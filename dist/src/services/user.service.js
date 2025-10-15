import userRepository from '../repositories/user.repository';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
class UserService {
    async register(data) {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const userData = { ...data, password: hashedPassword };
        return await userRepository.create(userData);
    }
    async login(email, password) {
        const user = await userRepository.findByEmail(email);
        if (!user) {
            throw new Error('Utilisateur non trouvé');
        }
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            throw new Error('Mot de passe incorrect');
        }
        const token = jwt.sign({ id: user.id, role: user.role, companyId: user.companyId }, process.env.JWT_SECRET);
        return { user, token };
    }
    async getUserById(id) {
        return await userRepository.findById(id);
    }
    async updateUser(id, data) {
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }
        return await userRepository.update(id, data);
    }
}
export default new UserService();
//# sourceMappingURL=user.service.js.map