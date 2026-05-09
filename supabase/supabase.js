import { createClient } from "@supabase/supabase-js";

let projectUrl = "https://cmympfphzdbewqhifmiw.supabase.co"
let anonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNteW1wZnBoemRiZXdxaGlmbWl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNDE4NTcsImV4cCI6MjA5MzgxNzg1N30.gC-ZcOMmYECBrdyXBfHMs-KW_5Gp364NgY_XiowW0XU"
export const supabase = createClient(projectUrl,anonKey)
