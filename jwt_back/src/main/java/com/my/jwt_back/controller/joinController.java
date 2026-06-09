package com.my.jwt_back.controller;

import com.my.jwt_back.dto.JoinDto;
import com.my.jwt_back.service.JoinService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@ResponseBody
@Slf4j
public class joinController {
    private final JoinService joinService;

    public joinController(JoinService joinService) {
        this.joinService = joinService;
    }

    @PostMapping("/join")
    public String joinProcess(@RequestBody JoinDto joinDto){
        log.info("email : {}, Password : {}", joinDto.getEmail(), joinDto.getPassword());
        // 서비스에 저장 요청
        joinService.joinProcess(joinDto);
        // 요청한 곳에 보낼 결과
        return "OK";
    }
}
