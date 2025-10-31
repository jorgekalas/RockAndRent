package com.DigitalBooking.service.interfaces;

import com.DigitalBooking.exceptions.ProductNotFoundException;
import com.DigitalBooking.model.Product;
import com.DigitalBooking.model.dto.ProductList;
import com.DigitalBooking.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.validation.Valid;
import java.util.Optional;

public interface ProductService {


    Product addProduct(@Valid Product dto);

    Optional<Product> searchProduct(Integer id);

    Product updateProduct(@Valid Product dto) throws ProductNotFoundException;

    void deleteProduct(Integer id) throws Exception;

    ProductList listProduct();


}
