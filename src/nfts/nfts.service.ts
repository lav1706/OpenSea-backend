import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreateNftDto } from './dto/create-nft.dto';
import { UpdateNftDto } from './dto/update-nft.dto';

@Injectable()
export class NftsService {
  constructor(private prisma: PrismaService) {}

  async create(createNftDto: CreateNftDto) {
    try {
      const collection = await this.prisma.collection.findUnique({
        where: {
          id: createNftDto.collectionId,
        },
      });

      if (!collection) {
        throw new NotFoundException(
          `Collection with ID ${createNftDto.collectionId} not found`,
        );
      }

      return await this.prisma.nFT.create({
        data: createNftDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('NFT with this token ID already exists');
      }

      throw error;
    }
  }

  findAll() {
    return this.prisma.nFT.findMany({
      include: {
        collection: true,
      },
    });
  }

  async findOne(id: number) {
    const nft = await this.prisma.nFT.findUnique({
      where: { id },
      include: {
        collection: true,
      },
    });

    if (!nft) {
      throw new NotFoundException(`NFT with ID ${id} not found`);
    }

    return nft;
  }

  async update(id: number, updateNftDto: UpdateNftDto) {
    try {
      await this.findOne(id);

      return await this.prisma.nFT.update({
        where: { id },
        data: updateNftDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('NFT with this token ID already exists');
      }

      throw error;
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.nFT.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`NFT with ID ${id} not found`);
      }

      throw error;
    }
  }
}
