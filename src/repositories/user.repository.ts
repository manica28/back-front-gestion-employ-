import prisma from '../prisma/client';

class UserRepository {
  async create(data: any) {
    return await prisma.user.create({ data });
  }

  async findByEmail(email: string) {
    return await prisma.user.findUnique({
      where: { email },
      include: { company: true }
    });
  }

  async findById(id: string) {
    return await prisma.user.findUnique({
      where: { id },
      include: { company: true }
    });
  }

  async findByCompany(companyId: string) {
    return await prisma.user.findMany({
      where: { companyId }
    });
  }

  async update(id: string, data: any) {
    return await prisma.user.update({
      where: { id },
      data
    });
  }

  async delete(id: string) {
    return await prisma.user.delete({
      where: { id }
    });
  }
}

export default new UserRepository();