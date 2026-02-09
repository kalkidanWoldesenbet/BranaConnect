'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'

export async function updateProfile(prevState: any, formData: FormData) {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'Not authenticated', success: '' }
    }

    const fullName = formData.get('fullName') as string
    const bio = formData.get('bio') as string
    const role = formData.get('role') as string

    const { error } = await supabase
        .from('profiles')
        .update({
            full_name: fullName,
            bio,
            role,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)

    if (error) {
        return { error: error.message, success: '' }
    }

    revalidatePath('/dashboard')
    return { success: 'Profile updated successfully!', error: '' }
}
