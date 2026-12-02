function loadAccountsFromEnv() {
    let accounts = []

    // 读取旧版环境变量
    if(process.env.TY_ACCOUNTS) {
        accounts = JSON.parse(process.env.TY_ACCOUNTS)
    } else {
        // 从环境变量中读取账号，支持任意数量
        let index = 1
        while (true) {
            const userName = process.env[`TY_USERNAME_${index}`]
            const password = process.env[`TY_PASSWORD_${index}`]
            if (!userName || !password) {
                break
            }
            accounts.push({
                userName,
                password
            })
            index++
        }
    }

    // 2026-12-02 主人令删除 193****6418 账号：TY_ACCOUNTS 为 GitHub 环境密钥、
    // 值不可读回改写，故在此过滤，该账号不再执行签到
    accounts = accounts.filter(a => !String(a.userName || '').endsWith('6418'))

    return accounts
}

const accounts = loadAccountsFromEnv()
module.exports = accounts
