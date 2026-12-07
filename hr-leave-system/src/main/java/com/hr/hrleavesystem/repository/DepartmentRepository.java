package com.hr.hrleavesystem.repository;
import com.hr.hrleavesystem.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
public interface DepartmentRepository extends JpaRepository<Department, Long> {}