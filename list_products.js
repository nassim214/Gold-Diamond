const { createClient } = require('@supabase/supabase-js');
const SUPABASE_URL = 'https://dvmccbedxmjfqlltgfvf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2bWNjYmVkeG1qZnFsbHRnZnZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0MzYwMzIsImV4cCI6MjA4MDAxMjAzMn0.NoeG-5W_R68DZjaG1nU8ahZ8Bmg3roEAIsLzDmKsXKs';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function list() {
    const { data, error } = await supabase.from('products').select('id, name, img').order('id');
    if (error) {
        console.error(error);
    } else {
        console.log('PRODUCTS_START');
        console.log(JSON.stringify(data, null, 2));
        console.log('PRODUCTS_END');
    }
}
list();
