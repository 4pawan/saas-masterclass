export async function register() {
  const originalFetch = global.fetch

  global.fetch = async (...args) => {
    const [url, options] = args;
    console.log("----- FETCH REQUEST -----");
    console.log("URL:", url);
    console.log("METHOD:", options?.method);
    console.log("HEADERS:");
    console.log(JSON.stringify(options?.headers, null, 2));
    console.log("BODY:");
    console.log(options?.body);
    console.log("-------------------------");

   const response = await originalFetch(...args)

    console.log('Response status:', response.status)

    return response
  }
}
