import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HelperService } from 'src/shared/helpers/helper/helper.service';
import { ErrorConstant } from 'src/constants/error';
import { Store } from './models/store/store';

@Injectable()
export class StoresService {

    constructor(
        @InjectModel('Stores')
        private readonly storeModel: Model<Store>,
        private readonly helperService: HelperService,
    ) { }

    async get(query?: { [key: string]: any }) {
        let readQuery: { [key: string]: any } = {};

        if (query.storeId) {
            readQuery._id = query.storeId;
        }

        if (query.storeIds) {
            readQuery._id = { $in: query.storeIds.split(',') };
        }

        if (query.name) {
            readQuery.name = { $regex: new RegExp(query.name, 'i') };
        }

        if (query.description) {
            readQuery.description = query.description;
        }

        if (query.owner) {
            readQuery.owner = query.owner;
        }

        // if (query.emailValue) {
        //     readQuery['email.value'] = query.emailValue;
        // }

        if (query.address) {
            readQuery.address = query.address;
        }


        if (query.search) {
            readQuery['$text'] = { $search: query.search };
        }

        readQuery.sort = { 'timestamp.createdAt': -1 };
        if (query.sort) {
            switch (query.sort) {
                case 'mrc': {
                    readQuery.sort = { 'timestamp.createdAt': -1 };
                    break;
                }

                case 'mru': {
                    readQuery.sort = { 'timestamp.updatedAt': -1 };
                    break;
                }

                case 'namea': {
                    readQuery.sort = { name: 1 };
                    break;
                }

                case 'named': {
                    readQuery.sort = { name: -1 };
                    break;
                }
            }
        }

        query.sort = readQuery.sort;
        delete readQuery.sort;

        let limit: number = !isNaN(query.limit)
            ? query.limit === -1
                ? 0
                : query.limit
            : 20;

        let page: number = !isNaN(query.page) ? query.page : 1;
        let skip = (page - 1) * limit;

        query.fields = query.fields
            ? query.fields
                .split(',')
                .reduce((a: any, b: any) => ((a[b] = true), a), {})
            : {};

        let stores = await this.storeModel
            .find(readQuery)
            .select(query.fields)
            .limit(limit)
            .sort(query.sort)
            .skip(skip)
            .exec();

        let totalCount = await this.storeModel.countDocuments(readQuery);

        return {
            totalCount,
            currentCount: stores.length,
            stores: (stores.length && stores) || null,
        };
    }

    async create(store: { [key: string]: any }) {
        let newStore = new this.storeModel(store);

        let validationErrors = newStore.validateSync();

        if (validationErrors) {
            let error =
                validationErrors.errors[Object.keys(validationErrors.errors)[0]]
                    .message;

            throw new BadRequestException(this.helperService.getDbErr(error));
        }

        try {
            return await newStore.save();
        } catch (e) {
            throw new BadRequestException({
                error: ErrorConstant.UNKNOWN_ERROR,
                msgVars: {
                    message: e,
                },
            });
        }
    }

    async update(store: { [key: string]: any }) {
        let foundUser = await this.storeModel
            .findOne({
                _id: store.storeId,
            })
            .exec();

        if (!foundUser) {
            throw new BadRequestException({
                error: ErrorConstant.INVALID_FIELD,
                msgVars: {
                    field: 'storeId',
                },
            });
        }

        if (store.name) {
            foundUser.name = store.name;
        }

        if (store.description) {
            foundUser.description = store.description;
        }

        if (store.owner) {
            foundUser.owner = store.owner;
        }

        if (store.address) {
            foundUser.address = store.address;
        }

        foundUser.timestamp.updatedAt = new Date().getTime();

        let validationErrors = foundUser.validateSync();

        if (validationErrors) {
            let error =
                validationErrors.errors[Object.keys(validationErrors.errors)[0]]
                    .message;

            throw new BadRequestException(this.helperService.getDbErr(error));
        }

        return await foundUser.save();
    }

    async delete(storeId: string) {
        return await this.storeModel.findOneAndDelete({ _id: storeId });
    }
}
