import { createClient } from '@supabase/supabase-js';

// بيانات افتراضية للاستخدام إذا لم يتم إعداد Supabase بعد
const defaultData = {
  contactInfo: {
    phone: '716-322-5555',
    address: '2756 Bailey Ave, Buffalo, New York',
    email: 'info@yellowphone.com'
  },
  announcementBar: {
    text: '🎉 Special Offer: 20% Off All Repairs This Week! 🎉',
    active: true
  },
  carouselImages: [
    { id: 'img1', src: '/images/hero1.svg', alt: 'Phone Repair Service' },
    { id: 'img2', src: '/images/hero2.svg', alt: 'Activations & Accessories' }
  ],
  promotions: [
    { id: 'promo1', text: '20% Off All Phone Repairs', active: true },
    { id: 'promo2', text: 'Free Screen Protector with Any Repair', active: true },
    { id: 'promo3', text: 'Same Day Service Available', active: true }
  ]
};

// دالة لجلب البيانات (تعمل مع Supabase أو تستخدم البيانات الافتراضية)
export async function getData() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

    if (!supabaseUrl || !supabaseKey || supabaseUrl === 'your-project-url') {
      // استخدام البيانات الافتراضية إذا لم يتم إعداد Supabase
      return defaultData;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // جلب جميع البيانات من الجداول
    const [contactRes, announcementRes, imagesRes, promotionsRes] = await Promise.all([
      supabase.from('contact_info').select('*').limit(1).single(),
      supabase.from('announcement_bar').select('*').limit(1).single(),
      supabase.from('carousel_images').select('*'),
      supabase.from('promotions').select('*')
    ]);

    return {
      contactInfo: contactRes.data || defaultData.contactInfo,
      announcementBar: announcementRes.data ? {
        text: announcementRes.data.text,
        active: announcementRes.data.active
      } : defaultData.announcementBar,
      carouselImages: imagesRes.data || defaultData.carouselImages,
      promotions: (promotionsRes.data || defaultData.promotions).map(p => ({
        id: p.id,
        text: p.text,
        active: p.active
      }))
    };
  } catch (error) {
    console.error('Error fetching data from Supabase:', error);
    return defaultData;
  }
}

// دالة لحفظ البيانات
export async function saveData(data: any) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

    if (!supabaseUrl || !supabaseKey || supabaseUrl === 'your-project-url') {
      // لا يمكن حفظ البيانات بدون Supabase
      console.warn('Supabase not configured, data not saved');
      return false;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // تحديث جدول contact_info
    await supabase.from('contact_info').update(data.contactInfo).eq('id', 1);

    // تحديث جدول announcement_bar
    await supabase.from('announcement_bar').update({
      text: data.announcementBar.text,
      active: data.announcementBar.active
    }).eq('id', 1);

    // حذف وإعادة إضافة الصور
    await supabase.from('carousel_images').delete().neq('id', 'dummy');
    for (const img of data.carouselImages) {
      await supabase.from('carousel_images').insert(img);
    }

    // حذف وإعادة إضافة العروض
    await supabase.from('promotions').delete().neq('id', 'dummy');
    for (const promo of data.promotions) {
      await supabase.from('promotions').insert({
        id: promo.id,
        text: promo.text,
        active: promo.active
      });
    }

    return true;
  } catch (error) {
    console.error('Error saving data to Supabase:', error);
    return false;
  }
}

// تصدير
export default {
  data: defaultData
};
