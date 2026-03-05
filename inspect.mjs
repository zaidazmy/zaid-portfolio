import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const envFile = fs.readFileSync('.env.local', 'utf8');

let supaUrl = '';
let supaKey = '';

for (const line of envFile.split('\n')) {
    if (line.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) supaUrl = line.split('=')[1].trim();
    if (line.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) supaKey = line.split('=')[1].trim();
}

const supabase = createClient(supaUrl, supaKey);

async function run() {
    const { data, error } = await supabase.from('projects').select('*').limit(1);
    console.log("data:");
    console.dir(data, { depth: null });
    console.log("error:");
    console.dir(error);
}

run();
