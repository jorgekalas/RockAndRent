package com.DigitalBooking.service.interfaces;

import com.DigitalBooking.exceptions.ResourceNotFoundException;
import com.DigitalBooking.model.Category;
import org.springframework.stereotype.Service;


import java.util.List;
import java.util.Optional;



public interface CategoryService {

    Category addCategory(Category category);

    Optional<Category> searchCategory(Integer id);

    Optional<Category> searchCategoryByTitle(String title) throws ResourceNotFoundException;


    Category updateCategory(Category category);

    void deleteCategory (Integer id) throws Exception;

    List<Category> listCategories();
}
