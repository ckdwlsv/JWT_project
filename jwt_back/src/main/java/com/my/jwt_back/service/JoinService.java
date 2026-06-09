package com.my.jwt_back.service;

import com.my.jwt_back.dto.JoinDto;
import com.my.jwt_back.entity.UserEntity;
import com.my.jwt_back.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class JoinService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder bCryptPasswordEncoder;

    public JoinService(UserRepository userRepository, BCryptPasswordEncoder bCryptPasswordEncoder) {
        this.userRepository = userRepository;
        this.bCryptPasswordEncoder = bCryptPasswordEncoder;
    }

    // 회원 강비 서비스
    public void joinProcess(JoinDto joinDto){
        // Dto로 받은 email, password를 변수로 저장
        String userEmail = joinDto.getEmail();
        String password = joinDto.getPassword();
        // 이메일 중복 확인
        Boolean isExist = userRepository.existsByEmail(userEmail);
        if(isExist) return;
        // 새로운 유저면 엔티티 만들고 저장
        UserEntity data = new UserEntity();
        data.setEmail(userEmail);
        data.setPassword(bCryptPasswordEncoder.encode(password));
        data.setRole("ROLE_USER");
        userRepository.save(data);
        }

}
