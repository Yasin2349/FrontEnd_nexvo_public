import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    data: null as any,
  }),
  actions: {
    setData(payload: any) {
      this.data = payload
    },
    clearData() {
      this.data = null
    },
  },
})  
