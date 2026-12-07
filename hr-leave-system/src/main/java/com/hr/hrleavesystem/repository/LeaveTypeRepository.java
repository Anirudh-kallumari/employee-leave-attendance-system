package com.hr.hrleavesystem.repository;
import com.hr.hrleavesystem.entity.LeaveType;
import org.springframework.data.jpa.repository.JpaRepository;
public interface LeaveTypeRepository extends JpaRepository<LeaveType, Long> {}