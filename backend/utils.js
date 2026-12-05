export const parseUserInfo = (req) => {
    const body = req.body
    const username = body.username
    const password = body.password

    return [username, password]
}