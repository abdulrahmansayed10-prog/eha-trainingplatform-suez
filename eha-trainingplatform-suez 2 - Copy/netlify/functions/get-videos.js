// استيراد مكتبة pg للتعامل مع قاعدة البيانات
const { Pool } = require('pg');

// إنشاء اتصال باستخدام رابط الاتصال المخزن في متغيرات البيئة
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// هذه هي الوظيفة الرئيسية التي ستنفذها Netlify
exports.handler = async (event, context) => {
  try {
    // الاتصال بقاعدة البيانات
    const client = await pool.connect();
    
    // تنفيذ استعلام SQL لجلب كل البيانات من جدول الفيديوهات
    const result = await client.query('SELECT * FROM videos ORDER BY id;');
    
    // تحرير الاتصال
    client.release();

    // إرجاع البيانات بنجاح كـ JSON
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*' // للسماح بالطلبات من أي مكان
      },
      body: JSON.stringify(result.rows),
    };
  } catch (error) {
    // في حالة حدوث خطأ، يتم إرجاع رسالة الخطأ
    console.error('Error fetching videos:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to fetch data' }),
    };
  }
};