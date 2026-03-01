export async function register() {
  const originalFetch = global.fetch

  global.fetch = async (...args) => {
    console.log('Outgoing request URL:', args[0])
    console.log('Options:', args[1])

    const response = await originalFetch(...args)

    console.log('Response status:', response.status)

    return response
  }
}
