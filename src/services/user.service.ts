import userRepository from '../repositories/user.repository';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

class UserService {
  async register(data: any) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const userData = { ...data, password: hashedPassword };
    return await userRepository.create(userData);
  }

  async login(email: string, password: string) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }
    console.log('DEBUG: User found:', { id: user.id, email: user.email, role: user.role, companyId: user.companyId });
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new Error('Mot de passe incorrect');
    }
    const token = jwt.sign({ id: user.id, role: user.role, companyId: user.companyId }, process.env.JWT_SECRET!);
    console.log('DEBUG: JWT signed with payload:', { id: user.id, role: user.role, companyId: user.companyId });
    return { user, token };
  }

  async getUserById(id: string) {
    return await userRepository.findById(id);
  }

  async updateUser(id: string, data: any) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return await userRepository.update(id, data);
  }
}

export default new UserService();