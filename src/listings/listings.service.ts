import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { ListingStatus, Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';

import { CreateListingDto } from './dto/create-listing.dto';
import { UpdateListingDto } from './dto/update-listing.dto';

@Injectable()
export class ListingsService {
  constructor(private prisma: PrismaService) {}

  async create(
    createListingDto: CreateListingDto,
  ) {
    try {
      const nft = await this.prisma.nFT.findUnique({
        where: {
          id: createListingDto.nftId,
        },
      });

      if (!nft) {
        throw new NotFoundException(
          `NFT with ID ${createListingDto.nftId} not found`,
        );
      }

      return await this.prisma.listing.create({
        data: {
          ...createListingDto,
          status: ListingStatus.ACTIVE,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This NFT is already listed');
      }

      throw error;
    }
  }

  findAll() {
    return this.prisma.listing.findMany({
      include: {
        nft: {
          include: {
            collection: true,
          },
        },
      },
    });
  }

  async findOne(id: number) {
    const listing = await this.prisma.listing.findUnique({
      where: { id },
      include: {
        nft: {
          include: {
            collection: true,
          },
        },
      },
    });

    if (!listing) {
      throw new NotFoundException(`Listing with ID ${id} not found`);
    }

    return listing;
  }

  async update(
    id: number,
    updateListingDto: UpdateListingDto,
  ) {
    try {
      await this.findOne(id);

      return await this.prisma.listing.update({
        where: { id },
        data: updateListingDto,
      });
    } catch (error) {
      throw error;
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.listing.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Listing with ID ${id} not found`);
      }

      throw error;
    }
  }
}
