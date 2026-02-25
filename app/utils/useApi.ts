import { useDataUserSave } from '~/stores/DataUser'

type QueryParams = Record<string, string | number | boolean | undefined>

export const useApi = () => {
  const userStore = useDataUserSave()
  const { public: config } = useRuntimeConfig()
  const baseUrl = config.apiUrl

  if (!baseUrl) {
    console.error('❌ API baseUrl is empty')
  }

  let get: (url: string, query?: Record<string, any>) => Promise<any>
  let post: (url: string, body?: any) => Promise<any>

  if (userStore.isOflineAPI === true) {
    get = async (url, query) => {
      let finalUrl = url
      if (query && Object.keys(query).length > 0) {
        const params = new URLSearchParams(query as any).toString()
        finalUrl += `?${params}`
      }
      return $fetch(finalUrl, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Accept-language': 'en',
          'Authorization': `Bearer ${userStore.accessToken}`,
        },
      })
    }

    post = async (url, body) => {
        return $fetch(`${url}`) 
    }
  } else {
    get = async (url, query) => {
      let finalUrl = baseUrl + url
      if (query && Object.keys(query).length > 0) {
        const params = new URLSearchParams(query as any).toString()
        finalUrl += `?${params}`
      }
      return $fetch(finalUrl, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Accept-language': 'en',
          'Authorization': `Bearer ${userStore.accessToken}`,
        },
      })
    }

    post = async (url, body) => {
      return $fetch(baseUrl + url, {
        method: 'POST',
        credentials: 'include',
        body,
        headers: {
          'Accept-language': 'en',
          'Authorization': `Bearer ${userStore.accessToken}`,
        },
      })
    }
  }

  return { get, post }
}
