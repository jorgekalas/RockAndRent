package com.DigitalBooking.service.impl;

import com.DigitalBooking.model.Category;
import com.DigitalBooking.repository.CategoryRepository;
import com.DigitalBooking.service.interfaces.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class CategoryServiceImpl implements CategoryService {
    private final CategoryRepository categoryRepository;
    //Add logger

    @Autowired
    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    //Add category (CREATE)
    public Category addCategory(Category category){

        return categoryRepository.save(category);
    }

    //Search category (READ)
    public Optional<Category> searchCategory(Integer id){

        return categoryRepository.findById(id);
    }

    public Optional<Category> searchCategoryByTitle(String title){
        return categoryRepository.findByTitle(title);
    }

    //Update category (UPDATE)
    public Category updateCategory(Category category){

        return categoryRepository.save(category);
    }

    //Delete category (DELETE)
    public void deleteCategory (Integer id) throws Exception {
        Optional<Category> searchedCategory = searchCategory(id);
        if (searchedCategory.isPresent())
            categoryRepository.deleteById(id);
        else
            throw new Exception("Category not found");
    }

    //Bring all categories
    public List<Category> listCategories(){

        List<Category> categories= categoryRepository.findAll();

        return categories;
    }
}
