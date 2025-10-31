package com.DigitalBooking.controller;

import com.DigitalBooking.exceptions.ProductNotFoundException;
import com.DigitalBooking.handler.ResponseHandler;
import com.DigitalBooking.model.Product;
import com.DigitalBooking.service.interfaces.ProductService;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
@RestController
@Api(tags = "Products")
@RequestMapping("/products")
public class ProductController{

    @Autowired
    private ProductService productService;

    @ApiOperation(value="addProduct", notes="Agregar un nuevo producto")
    @PostMapping
    public ResponseEntity<Object> addProduct(@Valid @RequestBody Product product){
        return ResponseHandler.generateResponse("The product has been added successfully", HttpStatus.CREATED,productService.addProduct(product));
    }

    @ApiOperation(value="searchProduct", notes="Buscar un producto por su ID")
    @GetMapping("/{id}")
    public ResponseEntity<Object> searchProduct (@PathVariable Integer id){
        ResponseEntity<Object> response=null;

        if (id != null && productService.searchProduct(id).isPresent())
            response = ResponseHandler.generateResponse("Product found", HttpStatus.OK, productService.searchProduct(id));
        else
            response = ResponseHandler.generateResponse("Product NOT found",HttpStatus.NOT_FOUND,null);
        return response;
    }

    @ApiOperation(value = "updateProduct", notes = "Actualizar un producto")
    @PutMapping()
    public ResponseEntity<Object> updateProduct(@Valid @RequestBody Product product) throws ProductNotFoundException {
        ResponseEntity<Object> response=null;

        if (product.getId() != null && productService.searchProduct(product.getId()).isPresent())
            response = ResponseHandler.generateResponse("The category has been updated successfully", HttpStatus.OK, productService.updateProduct(product));
        else
            response = ResponseHandler.generateResponse("Category NOT found",HttpStatus.NOT_FOUND,null);
        return response;
    }
    @ApiOperation(value = "deleteProduct", notes = "Eliminar una categoría por su ID")
    @DeleteMapping("/{id}")
    public ResponseEntity<Object> deleteProduct(@Valid @PathVariable Integer id) throws Exception {

        ResponseEntity<Object> response = null;

        if (productService.searchProduct(id).isPresent()) {
            productService.deleteProduct(id);
            response = ResponseHandler.generateResponseNoContent();
        }else {
            response = ResponseHandler.generateResponse("Product NOT found", HttpStatus.NOT_FOUND, null);
        }
        return response;
    }
    @ApiOperation(value="listProduct", notes="Listar todas los productos")
    @GetMapping()
    public ResponseEntity<Object> listProduct(){
        return ResponseHandler.generateResponse("List of all products", HttpStatus.OK, productService.listProduct());
    }
}