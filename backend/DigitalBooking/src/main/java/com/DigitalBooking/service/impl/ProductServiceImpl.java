package com.DigitalBooking.service.impl;

import com.DigitalBooking.exceptions.ProductNotFoundException;
import com.DigitalBooking.model.Product;
import com.DigitalBooking.model.dto.ProductList;
import com.DigitalBooking.repository.ProductRepository;
import com.DigitalBooking.service.interfaces.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class ProductServiceImpl implements ProductService {
 private final ProductRepository productRepository;


@Autowired
public ProductServiceImpl(ProductRepository productRepository){
    this.productRepository = productRepository;
}
    @Override
    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    @Override
    public Optional<Product> searchProduct(Integer id) {
        return productRepository.findById(id);
    }

    @Override
    public Product updateProduct(Product product) throws ProductNotFoundException {
        return productRepository.save(product);
    }

    @Override
    public void deleteProduct(Integer id) throws Exception {
        Optional<Product> searchedProduct = searchProduct(id);
        if (searchedProduct.isPresent())
            productRepository.deleteById(id);
        else
            throw new Exception("Product not found");
    }

    @Override
    public ProductList listProduct() {
        List<Product> listProducts = productRepository.findAll();
        ProductList productList = new ProductList();
        productList.setProducts(listProducts);
        return (ProductList) listProducts;
    }
}
