package com.klef.sdp.repository;

import com.klef.sdp.model.Food;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface FoodRepository extends JpaRepository<Food, Long> {

    @Query("select f.id from Food f where f.manager.id = :managerId")
    List<Long> findIdsByManagerId(@Param("managerId") Long managerId);

    @Modifying
    @Query("delete from Food f where f.manager.id = :managerId")
    void deleteByManagerId(@Param("managerId") Long managerId);
}
