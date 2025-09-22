package com.klef.sdp.service;

import com.klef.sdp.model.Food;
import java.util.List;

public interface FoodService {
    Food addFood(Food food);
    void deleteFood(Long id);
    List<Food> getAllFoods();
}
