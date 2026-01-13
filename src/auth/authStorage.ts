// Fake user storage
import { type User } from './types'

const USERS_KEY = 'users'
const CURRENT_USER_KEY = 'currentUser'

export function getUsers(): User[] {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]")
}

export function saveUser(user: User) {
    const users = getUsers()
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]))
}

export function findUser(email: string): User | undefined {
    const users = getUsers()
    return users.find(user => user.email === email)
}

export function setCurrentUser(user: User) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
}

export function getCurrentUser(): User | null {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null")
}

export function clearCurrentUser() {
    localStorage.removeItem(CURRENT_USER_KEY)
}