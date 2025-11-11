// src/supabase.js
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://wrjubfhpaxpchuehzctz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyanViZmhwYXhwY2h1ZWh6Y3R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2OTkzNTcsImV4cCI6MjA3ODI3NTM1N30.o89jXrXaFll4VKW9iEEk0N70xFk8o5I6aMzLTbYyT4o';
export const supabase = createClient(supabaseUrl, supabaseKey);
