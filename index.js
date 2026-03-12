async function main(){
  const sleep = async (n) => new Promise((resolve) => setTimeout(resolve, n))

  let counter = 0

  function func(){
      return ++counter
  }

  function createCash(fn, ttl) {
    let cachedValue = null
    let lastCallTime = 0

    return function () {
      const now = Date.now()

      if (now - lastCallTime > ttl) {
        cachedValue = fn()
        lastCallTime = now
      }

      return cachedValue
    }
  }

  const myCash = createCash(func, 1000)

  await sleep(1000)
  console.log(myCash()) 
  console.log(myCash())

  await sleep(3000)
  console.log(myCash())
  console.log(myCash())
}

main()