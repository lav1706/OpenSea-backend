import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreateCollectionDto } from './dto/create-collection.dto';
import { UpdateCollectionDto } from './dto/update-collection.dto';

@Injectable()
export class CollectionsService {
  constructor(private prisma: PrismaService) {}

  async create(createCollectionDto: CreateCollectionDto) {
    try {
      const user = await this.prisma.user.findUnique({
        where: {
          id: createCollectionDto.creatorId,
        },
      });

      if (!user) {
        throw new NotFoundException(
          `User with ID ${createCollectionDto.creatorId} not found`,
        );
      }

      return await this.prisma.collection.create({
        data: createCollectionDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Collection name already exists for this user',
        );
      }

      throw error;
    }
  }

  findAll() {
    return this.prisma.collection.findMany({
      include: {
        creator: true,
      },
    });
  }

  async findOne(id: number) {
    const collection = await this.prisma.collection.findUnique({
      where: { id },
      include: {
        creator: true,
      },
    });

    if (!collection) {
      throw new NotFoundException(
        `Collection with ID ${id} not found`,
      );
    }

    return collection;
  }

  async update(
    id: number,
    updateCollectionDto: UpdateCollectionDto,
  ) {
    try {
      await this.findOne(id);

      return await this.prisma.collection.update({
        where: { id },
        data: updateCollectionDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Collection name already exists for this user',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.collection.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(
          `Collection with ID ${id} not found`,
        );
      }

      throw error;
    }
  }
}