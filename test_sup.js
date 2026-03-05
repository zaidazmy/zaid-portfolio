const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function testsup() {
    const { data, error } = await supabase.from('projects').insert({
        title: 'Test Create',
        slug: 'test-create-api',
        featured: false,
        published: false,
        format: 'logo',
        category: [],
        tags: [],
        images: []
    });
    console.log("INSERT WITH FORMAT:");
    console.log("data:", data, "error:", error);
}

testsup();
