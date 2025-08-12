import { ref, onMounted } from 'vue'
import { supabase } from '../supabase.js'

const user = ref(null)
const loading = ref(true)

export const useAuth = () => {
  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    return { data, error }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (!error) {
      user.value = null
    }
    return { error }
  }

  const checkUser = async () => {
    loading.value = true
    const { data: { user: currentUser } } = await supabase.auth.getUser()
    user.value = currentUser
    loading.value = false
  }

  onMounted(() => {
    checkUser()
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      user.value = session?.user || null
      loading.value = false
    })

    return () => subscription.unsubscribe()
  })

  return {
    user,
    loading,
    signIn,
    signOut,
    checkUser
  }
}