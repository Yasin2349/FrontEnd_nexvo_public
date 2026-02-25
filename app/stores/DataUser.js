import { defineStore } from 'pinia'

export const useDataUserSave = defineStore('DataUserSave', {
  state: () => ({
    name: '',
    family: '',
    email: '',
    accessToken: '',
    expiresAt: 0,
    isTokenExpired: true,
    mode:'dark',
    isOflineAPI: false,
  }),

  getters: {
    tokenStatus: (state) => (state.isTokenExpired ? 'Expired' : 'Valid'),
  },

  actions: {
    setUser(name, family) {
      this.name = name
      this.family = family
    },

    setAccessToken(token) {
      this.accessToken = token
    },

    setExpireTime(timestamp) {
      this.expiresAt = timestamp
      this.checkTokenExpiration()
    },
    setEmail(email) {   
      this.email = email
    },

    
    checkTokenExpiration() {
      if (!this.expiresAt) {
        this.isTokenExpired = true
        return
      }

      
      const expireTime =
        typeof this.expiresAt === 'string'
          ? new Date(this.expiresAt.replace(' ', 'T')).getTime()
          : this.expiresAt

      
      this.isTokenExpired = Date.now() >= expireTime
    },

    
    updateExpirationStatus() {
      this.checkTokenExpiration()
    },

    
    clearUser() {
      this.name = ''
      this.family = ''
      this.accessToken = ''
      this.expiresAt = 0
      this.isTokenExpired = true
    },
  },
})
