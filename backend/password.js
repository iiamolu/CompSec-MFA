// Password security functions
import bcrypt from 'bcrypt';

// Determines computational cost of password hashing (higher cost factor means harder to computationally password guess)
const SALT_ROUNDS = 12;

// Generates random salt for password hashing (async & await allow server to continue handling other work; export allows other backend files to use function)
export const generateSalt = async () => {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    return salt;
}

// Hashes password using randomly generated salt
export const hashPassword = async (password) => {
    const salt = await generateSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    // Will be stored in MySQL db
    return hashedPassword;
}

// Verify entered password matches stored password hash
export const verifyPassword = async (password, hashedPassword) => {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
}

