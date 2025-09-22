package com.klef.sdp.service;

import com.klef.sdp.model.Food;
import com.klef.sdp.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FoodServiceImpl implements FoodService {

    @Autowired
    private FoodRepository foodRepository;

    @Override
    public Food addFood(Food food) {
        food.setAvailable("YES"); // mark as available when added
        return foodRepository.save(food);
    }

    @Override
    public void deleteFood(Long id) {
        // Instead of deleting → mark as unavailable
        Food food = foodRepository.findById(id).orElse(null);
        if (food != null) {
            food.setAvailable("NO");
            foodRepository.save(food);
        }
    }

    @Override
    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }
}