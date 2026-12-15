# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview

**DayNday 자동 북마크** - Chrome 확장 프로그램 (Manifest V3)

아이콘 클릭 시 현재 탭을 `기타 북마크 > DayNday > YYYY > MM > YYYYMMDD` 경로에 자동 저장.
2016년부터 유지해온 날짜별 북마크 구조를 원클릭으로 자동화.

## 파일 구조

```
chrome_tune_bookmark/
├── manifest.json    - Manifest V3 설정
├── background.js    - 서비스 워커, 북마크 생성 로직
├── icon16.png
├── icon48.png
└── icon128.png
```

## 핵심 동작

1. 확장 아이콘 클릭 → 현재 탭 URL/제목 가져옴
2. `기타 북마크 > DayNday > YYYY > MM > YYYYMMDD` 경로 순차 탐색
3. 없는 폴더 자동 생성
4. 해당 날짜 폴더에 북마크 추가
5. 성공 시 "OK" badge, 실패 시 "ERR" badge (2초 후 소멸)

## 사용 API

- `chrome.bookmarks.getTree()` - 전체 트리 조회
- `chrome.bookmarks.create()` - 폴더/북마크 생성
- `chrome.bookmarks.getChildren()` - 하위 항목 조회

## 설치 방법

1. `chrome://extensions` 접속
2. 개발자 모드 활성화
3. "압축해제된 확장 프로그램을 로드합니다" 클릭 → 이 폴더 선택

## 주의사항

- 단축키는 manifest.json `commands`로 설정 시 Chrome 기본 단축키 충돌/로드 오류 발생
- **단축키는 반드시 `chrome://extensions/shortcuts`에서 수동 설정**
