package com.klef.sdp.service;

import com.klef.sdp.model.Order;
import com.klef.sdp.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public Order placeOrder(Order order) {
        order.setStatus("PENDING"); // default status
        return orderRepository.save(order);
    }

    @Override
    public List<Order> getOrdersByManager(Long managerId) {
        return orderRepository.findByFood_Manager_Id(managerId);
    }

    @Override
    public Order updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId).orElse(null);
        if (order != null) {
            order.setStatus(status);
            return orderRepository.save(order);
        }
        return null;
    }
}
