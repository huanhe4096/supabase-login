<template>
  <div class="container">
    <h1>Welcome to Dashboard</h1>
    <p>You are successfully logged in!</p>
    <p v-if="user">Email: {{ user.email }}</p>
    <br>
    <a href="#" @click.prevent="handleLogout" class="logout-link">
      {{ loading ? 'Logging out...' : 'Logout' }}
    </a>
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase.js'

export default {
  name: 'Dashboard',
  setup() {
    const router = useRouter()
    const user = ref(null)
    const loading = ref(false)
    const error = ref('')

    const handleLogout = async () => {
      loading.value = true
      error.value = ''

      try {
        const { error: logoutError } = await supabase.auth.signOut()
        
        if (logoutError) {
          error.value = logoutError.message
        } else {
          router.push('/')
        }
      } catch (err) {
        error.value = 'An unexpected error occurred'
      } finally {
        loading.value = false
      }
    }

    onMounted(async () => {
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      user.value = currentUser
      
      if (!currentUser) {
        router.push('/')
      }
    })

    return {
      user,
      loading,
      error,
      handleLogout
    }
  }
}
</script>