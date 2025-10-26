import { Body, Controller, Delete, Get, Post, Put, Query, UseGuards } from '@nestjs/common';
import { StoresService } from './stores.service';
import { RestrictUsersGuard } from 'src/shared/guards/restrictors/restrict-users/restrict-users.guard';
import { GetStoresDTO } from './dtos/get-stores.dto/get-stores.dto';
import { CreateStoreDTO } from './dtos/create-store.dto/create-store.dto';
import { UpdateStoreDTO } from './dtos/update-store.dto/update-store.dto';
import { ParseMongoIdPipe } from 'src/shared/pipes/parse-mongo-id/parse-mongo-id.pipe';

@Controller('stores')
export class StoresController {

    constructor(private readonly storeService: StoresService) { }

    @Get()
    @UseGuards(RestrictUsersGuard)
    async getStores(@Query() getStoresDTO: GetStoresDTO) {
        return await this.storeService.get(getStoresDTO);
    }

    @Post()
    @UseGuards()
    async createStore(@Body() createStoreDTO: CreateStoreDTO) {
        return await this.storeService.create(createStoreDTO);
    }

    @Put()
    @UseGuards()
    async updateStore(@Body() updateStoreDTO: UpdateStoreDTO) {
        return await this.storeService.update(updateStoreDTO);
    }

    @Delete()
    @UseGuards()
    async deleteUser(@Body('storeId', ParseMongoIdPipe) storeId: string) {
        return await this.storeService.delete(storeId);
    }
}
