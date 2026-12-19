<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS은 프라이버시(privacy)와 보안(security)에 중점을 둔 비영리 오픈소스 모바일 운영체제(operating system)입니다. 일상적으로 사용하는 Android 앱을 실행하면서도 공격자가 노리는 앱 샌드박스(app sandbox), 익스플로잇 완화(exploit mitigations), 권한 모델(permission model)을 강화해 휴대전화를 사용하기 어렵게 만들지 않습니다. Zcash 사용자에게는 모바일 자체 커스터디(self-custody)를 위한 탄탄한 기반이 됩니다. 유지 관리가 잘되는 거래정보 보호 지갑과 함께 사용하고, 보안 운용 수칙을 잘 지키세요.

> **지원 기기.** GrapheneOS은 지원되는 Google Pixel 휴대전화에만 설치할 수 있습니다. Motorola는 MWC 2026에서 GrapheneOS Foundation과의 파트너십을 발표했지만([Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), 아직 어떤 휴대전화가 해당되는지는 공개되지 않았습니다. 기기를 구매하기 전에 [공식 설치 페이지](https://grapheneos.org/install/web)에서 최신 지원 목록을 확인하세요.

## 제공 기능

- **강화된 앱 샌드박스.** 앱이 기본 Android보다 서로 더 엄격하게 격리되어, 침해된 앱이 접근할 수 있는 범위가 제한됩니다.
- **익스플로잇 완화.** 메모리 안전성을 강화하고 컴파일러 기반 보호 기능을 적용해 일반적인 취약점 유형을 줄입니다.
- **검증 부팅.** 하드웨어 기반 키를 사용해 운영체제가 변조되지 않았는지 휴대전화가 확인합니다.
- **세분화된 권한.** 앱별 네트워크 및 센서 권한을 포함해 각 앱이 접근할 수 있는 항목을 직접 관리할 수 있으며, 프라이버시 대시보드에서 앱이 어떤 항목을 사용했는지 확인할 수 있습니다.
- **USB 포트 보호.** 휴대전화가 잠겨 있을 때 USB 포트를 제한해 포렌식 및 케이블을 이용한 흔한 공격 경로를 차단합니다.
- **기본 암호화.** 기기 저장 공간은 처음부터 암호화되어 있습니다.
- **빠른 보안 업데이트.** 패치가 정기적으로 제공되므로 최신 보호 기능을 계속 사용할 수 있습니다.
- **강화된 브라우저와 최소한의 사전 설치 앱.** 기본 브라우저인 Vanadium은 보안과 추적 방지를 위해 설계되었으며, 시스템에는 공격 표면을 줄이기 위해 최소한의 소프트웨어만 제공됩니다.

## GrapheneOS 설치

공식 설치 안내만 사용하세요. 지원되는 방법은 2가지입니다.

| 방법 | 적합한 사용자 | 안내 |
| --- | --- | --- |
| WebUSB 설치 프로그램 | 대부분의 사용자. 지원되는 브라우저에서 실행 | [웹 설치 안내](https://grapheneos.org/install/web) |
| 명령줄 | 모든 것을 직접 제어하려는 기술 사용자 | [명령줄 설치 안내](https://grapheneos.org/install/cli) |

두 방법 모두 지원되는 Pixel 휴대전화, USB 케이블(A 또는 C), 컴퓨터의 충분한 여유 저장 공간이 필요합니다. 지원되는 운영체제와 브라우저 목록은 릴리스마다 달라지므로, 여기에 있는 정보를 기준으로 삼지 말고 공식 페이지([웹](https://grapheneos.org/install/web#prerequisites), [명령줄](https://grapheneos.org/install/cli#prerequisites))에서 사전 요구 사항을 확인하세요. 명령줄 사용에 익숙하지 않다면 이 방법은 권장하지 않습니다.

## 안전한 사용 습관

**기기**

- 운영체제를 최신 상태로 유지하고, 강력하고 고유한 PIN 또는 비밀번호를 설정하세요.
- 휴대전화를 잠금 해제 상태로 두지 말고 보안 잠금 화면을 사용하세요.
- 휴대전화를 분실하거나 손상하는 경우에 대비해 정기적으로 백업하세요.
- 설치 프로그램에서 요구하는 범위를 넘어 휴대전화를 루팅하거나 부트로더를 잠금 해제하지 마세요. 위에서 설명한 보호 기능이 약해집니다.

**앱과 계정**

- 각 앱에 필요한 권한만 부여하고, 수시로 검토하세요.
- 출처를 확인할 수 있는 곳에서 앱을 설치하고, 더 이상 사용하지 않거나 신뢰하지 않는 앱은 삭제하세요.
- 온라인 계정에서 2단계 인증을 사용 설정하세요. [하드웨어 보안 키](/privacy-tools/2fa-hardware-devices)를 사용하는 것이 가장 강력한 방법입니다.
- 기본 설정을 검토하고 프라이버시 선호 사항에 맞게 설정하세요.

**네트워크와 위치**

- 공용 Wi-Fi를 사용할 때는 주의하고, 필요할 때는 VPN을 사용하세요.
- 앱별 위치 접근을 제한하세요.
- 예상하지 못한 링크와 첨부 파일은 피싱일 수 있다고 생각하고 주의하세요.

**커뮤니티**

- 업데이트와 보안 조언을 확인하려면 GrapheneOS 팀과 포럼을 이용하는 것이 가장 좋습니다. [팀에 문의하기](https://grapheneos.org/contact).

## 관련 페이지

- [보안 메신저](/privacy-tools/secure-messengers): 보안이 강화된 기기에서 프라이버시를 지키며 소통하기
- [PGP 암호화](/privacy-tools/pgp-encryption): 암호화된 이메일 및 파일 교환
- [VPN 및 DVPN](/privacy-tools/vpn-and-dvpn): 모바일 네트워크 계층에서 프라이버시 보호하기
- [웹 브라우저](/privacy-tools/web-browsers): 모바일 브라우저 선택 및 보안 강화하기
