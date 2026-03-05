import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function run() {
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
    console.log("data:", data, "error:", error);
}

run();
