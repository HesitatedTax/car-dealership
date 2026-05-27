import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto, UpdateCarDto } from './dto';

@Controller('cars')
// @UsePipes(ValidationPipe)
export class CarsController {

    constructor(
    private readonly carsService: CarsService
    ){}

    @Get()
    getAllCars(){
        return this.carsService.findAll();
    }

    @Get(':id')
    getCarById(@Param('id', ParseUUIDPipe) id:string){
        return this.carsService.findOnebyId(id);
    }

    @Post()
    createCar(@Body() createCardDto:CreateCarDto ){
        return this.carsService.create(createCardDto);
    }

    @Patch(':id')
    updateCar(
        @Param('id',ParseUUIDPipe) id: string,
        @Body() UpdateCarDto: UpdateCarDto )
    {
        return this,this.carsService.update(id , UpdateCarDto);
    }
    
    @Delete(':id')
    deleteCar(@Param('id', ParseUUIDPipe) id:string){
         return this.carsService.delete(id)
    }
}
