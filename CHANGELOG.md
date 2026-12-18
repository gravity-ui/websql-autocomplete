# Changelog

## [13.16.3](https://github.com/gravity-ui/websql-autocomplete/compare/v13.16.2...v13.16.3) (2026-12-18)


### Bug Fixes

* configure trusted publishing ([#329](https://github.com/gravity-ui/websql-autocomplete/issues/329)) ([0de3f94](https://github.com/gravity-ui/websql-autocomplete/commit/0de3f94aae1af5ee504a1321d644e7f1530ba3b1))

## [13.16.2](https://github.com/gravity-ui/websql-autocomplete/compare/v13.16.1...v13.16.2) (2026-11-18)


### Bug Fixes

* suggest columns when FROM contains a subquery ([#325](https://github.com/gravity-ui/websql-autocomplete/issues/325)) ([3abef0d](https://github.com/gravity-ui/websql-autocomplete/commit/3abef0dd4467f22578bcd20babb9424f58e31d52))

## [13.16.1](https://github.com/gravity-ui/websql-autocomplete/compare/v13.16.0...v13.16.1) (2026-11-03)


### Bug Fixes

* **clickhouse:** preserve qualified tables in column suggestions ([#323](https://github.com/gravity-ui/websql-autocomplete/issues/323)) ([cb60169](https://github.com/gravity-ui/websql-autocomplete/commit/cb60169a907a0167a1605a6d08ed6700bbbd03cc))

## [13.16.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.15.1...v13.16.0) (2026-08-07)


### Features

* Support double curly placeholders as option for ch, pg, mysql, trino grammars ([#321](https://github.com/gravity-ui/websql-autocomplete/issues/321)) ([10cbd52](https://github.com/gravity-ui/websql-autocomplete/commit/10cbd52623a34b1e55e5cb804f8c97862e5c124d))

## [13.15.1](https://github.com/gravity-ui/websql-autocomplete/compare/v13.15.0...v13.15.1) (2026-07-16)


### Bug Fixes

* make types resolvable under moduleResolution nodenext ([#319](https://github.com/gravity-ui/websql-autocomplete/issues/319)) ([2beb79b](https://github.com/gravity-ui/websql-autocomplete/commit/2beb79b43268aa735ca4d941bbc15fcd8ef52836))

## [13.15.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.14.0...v13.15.0) (2026-05-20)


### Features

* **YQL:** update grammar ([#316](https://github.com/gravity-ui/websql-autocomplete/issues/316)) ([c84db55](https://github.com/gravity-ui/websql-autocomplete/commit/c84db552eeb9842b63295598fe1505c6d0d7e79c))

## [13.14.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.13.0...v13.14.0) (2025-11-06)


### Features

* **YQL:** suggest settings for streaming query ([#314](https://github.com/gravity-ui/websql-autocomplete/issues/314)) ([bcbacee](https://github.com/gravity-ui/websql-autocomplete/commit/bcbacee3bf68ff609f006c1c98e0e39135e4cfe5))

## [13.13.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.12.1...v13.13.0) (2025-11-06)


### Features

* **YQL:** update grammar ([#312](https://github.com/gravity-ui/websql-autocomplete/issues/312)) ([c302a7e](https://github.com/gravity-ui/websql-autocomplete/commit/c302a7e0ef80e39cb23ad40b039b44e05b21dfd8))

## [13.12.1](https://github.com/gravity-ui/websql-autocomplete/compare/v13.12.0...v13.12.1) (2025-10-13)


### Bug Fixes

* **PostgreSql:** columns are suggested when tableIdentifier contains schemaName ([#310](https://github.com/gravity-ui/websql-autocomplete/issues/310)) ([5b4d2fe](https://github.com/gravity-ui/websql-autocomplete/commit/5b4d2fe797c6cb3d98234a0547b8c59118fe0e4b))

## [13.12.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.11.2...v13.12.0) (2025-09-26)


### Features

* **Mongo:** Implement functions in MongoDB syntax and allow parsing them ([#308](https://github.com/gravity-ui/websql-autocomplete/issues/308)) ([c2db9b8](https://github.com/gravity-ui/websql-autocomplete/commit/c2db9b82b2a9687da9fba7f3678eeaa83023ed78))

## [13.11.2](https://github.com/gravity-ui/websql-autocomplete/compare/v13.11.1...v13.11.2) (2025-09-03)


### Bug Fixes

* **PostgreSql:** Fix extract tables function name ([#306](https://github.com/gravity-ui/websql-autocomplete/issues/306)) ([88e1adc](https://github.com/gravity-ui/websql-autocomplete/commit/88e1adcbaa5f185ac2041fe7e63b1a665ecaa33d))

## [13.11.1](https://github.com/gravity-ui/websql-autocomplete/compare/v13.11.0...v13.11.1) (2025-09-03)


### Bug Fixes

* **PostgreSql:** Fix schema and database suggestions inside table identifier ([#304](https://github.com/gravity-ui/websql-autocomplete/issues/304)) ([38725b8](https://github.com/gravity-ui/websql-autocomplete/commit/38725b88c4714b96cc84c5da45065db88e42899f))

## [13.11.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.10.2...v13.11.0) (2025-09-02)


### Features

* Add table/collection/key name extraction ([#300](https://github.com/gravity-ui/websql-autocomplete/issues/300)) ([1d69085](https://github.com/gravity-ui/websql-autocomplete/commit/1d690856a22b0ea2863c0b5c6027d1137cc7bed2))

## [13.10.2](https://github.com/gravity-ui/websql-autocomplete/compare/v13.10.1...v13.10.2) (2025-08-29)


### Bug Fixes

* statementPositions sometimes throwing error on valid statements ([#301](https://github.com/gravity-ui/websql-autocomplete/issues/301)) ([8bf7276](https://github.com/gravity-ui/websql-autocomplete/commit/8bf7276586d85f3124688526fa51809d3bacd296))

## [13.10.1](https://github.com/gravity-ui/websql-autocomplete/compare/v13.10.0...v13.10.1) (2025-08-05)


### Bug Fixes

* handle emojis while extracting statements ([#298](https://github.com/gravity-ui/websql-autocomplete/issues/298)) ([6214104](https://github.com/gravity-ui/websql-autocomplete/commit/62141048e1942896a734ccfba3f43a282d03e92a))

## [13.10.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.9.0...v13.10.0) (2025-07-07)


### Features

* rework statement extraction ([#296](https://github.com/gravity-ui/websql-autocomplete/issues/296)) ([3e3416f](https://github.com/gravity-ui/websql-autocomplete/commit/3e3416f6a76f168d7202c2b094f95071c6e1918f))

## [13.9.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.8.1...v13.9.0) (2025-03-24)


### Features

* **Trino:** enable multiple queries ([#294](https://github.com/gravity-ui/websql-autocomplete/issues/294)) ([7b2647d](https://github.com/gravity-ui/websql-autocomplete/commit/7b2647dd3bb1c953499de8de5c8828df5916173e))


### Bug Fixes

* **YQL:** keyword suggestion at ID_QUOTED ([#291](https://github.com/gravity-ui/websql-autocomplete/issues/291)) ([8a8fe71](https://github.com/gravity-ui/websql-autocomplete/commit/8a8fe718aacdf303d4c7015329590ac22539ae2c))

## [13.8.1](https://github.com/gravity-ui/websql-autocomplete/compare/v13.8.0...v13.8.1) (2025-02-26)


### Bug Fixes

* **PostgreSql:** correct plpgsql parsing ([#292](https://github.com/gravity-ui/websql-autocomplete/issues/292)) ([e837854](https://github.com/gravity-ui/websql-autocomplete/commit/e83785428d12f9938bea1ff32cde52603a405d13))
* **YQL:** absence of function completions at named node ([#290](https://github.com/gravity-ui/websql-autocomplete/issues/290)) ([771766e](https://github.com/gravity-ui/websql-autocomplete/commit/771766e24c353fa771a886fe004aa9893de1fa40))

## [13.8.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.7.1...v13.8.0) (2025-02-12)


### Features

* allow semicolon at the end of trino query ([#288](https://github.com/gravity-ui/websql-autocomplete/issues/288)) ([6d9817b](https://github.com/gravity-ui/websql-autocomplete/commit/6d9817bbae417b2ad2147ef4b3ab830b95e61e4f))

## [13.7.1](https://github.com/gravity-ui/websql-autocomplete/compare/v13.7.0...v13.7.1) (2025-02-11)


### Bug Fixes

* clickHouse autocomplete breaking because of undefined context ([#286](https://github.com/gravity-ui/websql-autocomplete/issues/286)) ([1f7d8aa](https://github.com/gravity-ui/websql-autocomplete/commit/1f7d8aa10bcd6f32152debe91f9d93bd4fe5a6af))

## [13.7.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.6.0...v13.7.0) (2025-01-31)


### Features

* add Trino column suggestions ([#282](https://github.com/gravity-ui/websql-autocomplete/issues/282)) ([0785d15](https://github.com/gravity-ui/websql-autocomplete/commit/0785d159861d73269fa8653751e5666476ededf0))

## [13.6.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.5.0...v13.6.0) (2025-01-27)


### Features

* Suggest quoted entities for MongoDB ([#280](https://github.com/gravity-ui/websql-autocomplete/issues/280)) ([4cc7db0](https://github.com/gravity-ui/websql-autocomplete/commit/4cc7db070ecf306ec89104e9560adfa4b20dc873))

## [13.5.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.4.0...v13.5.0) (2025-01-24)


### Features

* **YQL:** update grammar ([#278](https://github.com/gravity-ui/websql-autocomplete/issues/278)) ([77b56fe](https://github.com/gravity-ui/websql-autocomplete/commit/77b56fe8b65d6eb1a74e8e0afa2e4a9ce206699b))

## [13.4.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.3.1...v13.4.0) (2025-01-09)


### Features

* **YQL:** handle multi spaces before cursor ([#274](https://github.com/gravity-ui/websql-autocomplete/issues/274)) ([223111b](https://github.com/gravity-ui/websql-autocomplete/commit/223111b7b738138bf498bb7b39fb95755486b95b))

## [13.3.1](https://github.com/gravity-ui/websql-autocomplete/compare/v13.3.0...v13.3.1) (2024-12-28)


### Bug Fixes

* Fix databaseListCollectionsMethod rule for MongoDB/Improve test cases ([#275](https://github.com/gravity-ui/websql-autocomplete/issues/275)) ([7ba9e71](https://github.com/gravity-ui/websql-autocomplete/commit/7ba9e714cb5494b5f1caa21edc72f76d7737df57))

## [13.3.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.2.0...v13.3.0) (2024-12-26)


### Features

* Export interfaces from command extractor in MongoDB ([#272](https://github.com/gravity-ui/websql-autocomplete/issues/272)) ([320d5b6](https://github.com/gravity-ui/websql-autocomplete/commit/320d5b6698eaab24823190e0a542b6ff1265d595))

## [13.2.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.1.0...v13.2.0) (2024-12-26)


### Features

* Support remaining database commands for MongoDB ([#270](https://github.com/gravity-ui/websql-autocomplete/issues/270)) ([d302bcd](https://github.com/gravity-ui/websql-autocomplete/commit/d302bcd79860fe248b81236c2508771edbecf09d))

## [13.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v13.0.0...v13.1.0) (2024-12-25)


### Features

* **YQL:** improve variable symbol value types ([#268](https://github.com/gravity-ui/websql-autocomplete/issues/268)) ([7304b40](https://github.com/gravity-ui/websql-autocomplete/commit/7304b400319d69bc4ecaf5b4a1618a869ae75eb7))

## [13.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.8.0...v13.0.0) (2024-12-25)


### ⚠ BREAKING CHANGES

* Partially support database commands for MongoDB / Refactor interfaces / Collect command errors ([#265](https://github.com/gravity-ui/websql-autocomplete/issues/265))

### Features

* Partially support database commands for MongoDB / Refactor interfaces / Collect command errors ([#265](https://github.com/gravity-ui/websql-autocomplete/issues/265)) ([39476d3](https://github.com/gravity-ui/websql-autocomplete/commit/39476d3fff6dc7000da396861c46b82a521483c4))
* **YQL:** improve work with scopes ([#264](https://github.com/gravity-ui/websql-autocomplete/issues/264)) ([66ba285](https://github.com/gravity-ui/websql-autocomplete/commit/66ba285d16c1d9b73d655b4add380bd3e1f67433))

## [12.8.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.7.1...v12.8.0) (2024-12-23)


### Features

* Support remaining collection methods for MongoDB ([#262](https://github.com/gravity-ui/websql-autocomplete/issues/262)) ([2f357b0](https://github.com/gravity-ui/websql-autocomplete/commit/2f357b082c0ae29d610cab4a69012ae835446fdc))

## [12.7.1](https://github.com/gravity-ui/websql-autocomplete/compare/v12.7.0...v12.7.1) (2024-12-17)


### Bug Fixes

* extractStatementsUsingAutocomplete sometimes not working on semicolon ([#260](https://github.com/gravity-ui/websql-autocomplete/issues/260)) ([5a672ca](https://github.com/gravity-ui/websql-autocomplete/commit/5a672cad093cc5f66f4f55c8cc07b9b6f1dbcacd))

## [12.7.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.6.0...v12.7.0) (2024-12-13)


### Features

* **YQL:** support variables and scopes ([#258](https://github.com/gravity-ui/websql-autocomplete/issues/258)) ([2406c4d](https://github.com/gravity-ui/websql-autocomplete/commit/2406c4d23350fa6fa99c0911e23cb0d728394daa))

## [12.6.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.5.0...v12.6.0) (2024-12-09)


### Features

* expand export types ([#256](https://github.com/gravity-ui/websql-autocomplete/issues/256)) ([38f54e4](https://github.com/gravity-ui/websql-autocomplete/commit/38f54e4145b0e28907466f0c806ddc563cdcedac))

## [12.5.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.4.2...v12.5.0) (2024-12-03)


### Features

* Implement `extractStatementPositions` for MongoDB ([#254](https://github.com/gravity-ui/websql-autocomplete/issues/254)) ([c783892](https://github.com/gravity-ui/websql-autocomplete/commit/c783892fed187c29e2a4ef49faf347e67f13f1dd))
* Partial support of mongo dialect and commands extractor ([#252](https://github.com/gravity-ui/websql-autocomplete/issues/252)) ([6831e27](https://github.com/gravity-ui/websql-autocomplete/commit/6831e273394cb4bff916ab9a5398134a28065e0a))
* Support all find/insert commands for MongoDB ([#255](https://github.com/gravity-ui/websql-autocomplete/issues/255)) ([3ae2b51](https://github.com/gravity-ui/websql-autocomplete/commit/3ae2b51f89fdfa61fb7fc941b6778e5e6546a456))

## [12.4.2](https://github.com/gravity-ui/websql-autocomplete/compare/v12.4.1...v12.4.2) (2024-11-22)


### Bug Fixes

* add trino to package exports 2 ([#250](https://github.com/gravity-ui/websql-autocomplete/issues/250)) ([688308e](https://github.com/gravity-ui/websql-autocomplete/commit/688308e5b825fa62277cc2d2b65c4b273ed45371))

## [12.4.1](https://github.com/gravity-ui/websql-autocomplete/compare/v12.4.0...v12.4.1) (2024-11-22)


### Bug Fixes

* add trino to exports ([#248](https://github.com/gravity-ui/websql-autocomplete/issues/248)) ([d6a92b6](https://github.com/gravity-ui/websql-autocomplete/commit/d6a92b6991d68e6198a489dee86af720f507966f))

## [12.4.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.3.0...v12.4.0) (2024-11-22)


### Features

* trino autocomplete ([#245](https://github.com/gravity-ui/websql-autocomplete/issues/245)) ([d37ba50](https://github.com/gravity-ui/websql-autocomplete/commit/d37ba50007c013e4215db7766df7c5566d0e88ed))
* upgrade trino autocomplete ([#247](https://github.com/gravity-ui/websql-autocomplete/issues/247)) ([350c1d3](https://github.com/gravity-ui/websql-autocomplete/commit/350c1d3c5ef971424fd1d2723eb83d08d0e02a1e))

## [12.3.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.2.0...v12.3.0) (2024-11-14)


### Features

* Improve SELECT command for ClickHouse ([#243](https://github.com/gravity-ui/websql-autocomplete/issues/243)) ([81968db](https://github.com/gravity-ui/websql-autocomplete/commit/81968dba91c4e7b6e8c199e1d93795ac612b4f33))

## [12.2.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.1.2...v12.2.0) (2024-11-11)


### Features

* Allow to set any value after FORMAT TYPE for INSERT command in ClickHouse ([#240](https://github.com/gravity-ui/websql-autocomplete/issues/240)) ([b315855](https://github.com/gravity-ui/websql-autocomplete/commit/b315855e5165b944ac63f761e1cd61cccfa0df12))
* Support settings clause for DELETE command in ClickHouse ([#241](https://github.com/gravity-ui/websql-autocomplete/issues/241)) ([5ddd428](https://github.com/gravity-ui/websql-autocomplete/commit/5ddd4282dfc898fe00e934e3295a6e8d68e37024))

## [12.1.2](https://github.com/gravity-ui/websql-autocomplete/compare/v12.1.1...v12.1.2) (2024-11-08)


### Bug Fixes

* **package.json:** improve exports section ([#238](https://github.com/gravity-ui/websql-autocomplete/issues/238)) ([7f23ab1](https://github.com/gravity-ui/websql-autocomplete/commit/7f23ab1066d26a00d15586ebc2c84a8b573696d5))

## [12.1.1](https://github.com/gravity-ui/websql-autocomplete/compare/v12.1.0...v12.1.1) (2024-11-08)


### Bug Fixes

* **YQL:** explicitely export types ([#236](https://github.com/gravity-ui/websql-autocomplete/issues/236)) ([4d1989b](https://github.com/gravity-ui/websql-autocomplete/commit/4d1989b686e5bb4786cb42f96912165d07b86398))

## [12.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v12.0.0...v12.1.0) (2024-11-07)


### Features

* Improve ALTER command for ClickHouse ([#233](https://github.com/gravity-ui/websql-autocomplete/issues/233)) ([3b8e2e1](https://github.com/gravity-ui/websql-autocomplete/commit/3b8e2e1ce4d5f8ee8ca4029007df785912655764))
* **YQL:** support UPSERT and all columns suggestions ([#234](https://github.com/gravity-ui/websql-autocomplete/issues/234)) ([037ef37](https://github.com/gravity-ui/websql-autocomplete/commit/037ef37eb9014666d24b98c4137521197e0b991b))

## [12.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v11.0.0...v12.0.0) (2024-11-06)


### ⚠ BREAKING CHANGES

* rename startIndex to column in tokenize ([#216](https://github.com/gravity-ui/websql-autocomplete/issues/216))

### Features

* Improve INSERT command for ClickHouse ([#230](https://github.com/gravity-ui/websql-autocomplete/issues/230)) ([0208d51](https://github.com/gravity-ui/websql-autocomplete/commit/0208d51f297138751a44be149efefd65ad7e6269))
* Support all create commands ([#231](https://github.com/gravity-ui/websql-autocomplete/issues/231)) ([4d923cd](https://github.com/gravity-ui/websql-autocomplete/commit/4d923cd332614cce78712cee7fcf18796a4799fa))
* support extract statements api ([#216](https://github.com/gravity-ui/websql-autocomplete/issues/216)) ([a01b941](https://github.com/gravity-ui/websql-autocomplete/commit/a01b941c4f75fda92e246353dafed7bc0373c348))
* Support grant command for Clickhouse ([#227](https://github.com/gravity-ui/websql-autocomplete/issues/227)) ([4902a69](https://github.com/gravity-ui/websql-autocomplete/commit/4902a6946f0329187514753de0a4f192d2f56072))
* Support revoke command/grant command improvements for Clickhouse ([#229](https://github.com/gravity-ui/websql-autocomplete/issues/229)) ([80f32b0](https://github.com/gravity-ui/websql-autocomplete/commit/80f32b0e9a1912ae886e96cd4cebadd267e80432))
* **YQL:** update grammar ([#232](https://github.com/gravity-ui/websql-autocomplete/issues/232)) ([b0d0f35](https://github.com/gravity-ui/websql-autocomplete/commit/b0d0f351acf92ccad362348b33d4d07af6fc72d4))
* support extract statements api ([#216](https://github.com/gravity-ui/websql-autocomplete/issues/216))


### Bug Fixes

* decimal in Redis lexer ([#225](https://github.com/gravity-ui/websql-autocomplete/issues/225)) ([5c3469a](https://github.com/gravity-ui/websql-autocomplete/commit/5c3469a1301d33d197eea44175d52c31c3d7fbfc))

## [11.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v10.3.0...v11.0.0) (2024-09-12)


### ⚠ BREAKING CHANGES

* support most Redis string commands, rename suggestKeys to suggestStrings ([#217](https://github.com/gravity-ui/websql-autocomplete/issues/217))

### Features

* support most Redis common commands ([#219](https://github.com/gravity-ui/websql-autocomplete/issues/219)) ([d865ed6](https://github.com/gravity-ui/websql-autocomplete/commit/d865ed625648e9e459d38654fe54477d69b5bb7a))
* support most Redis list commands, add suggestLists to autocomplete ([#220](https://github.com/gravity-ui/websql-autocomplete/issues/220)) ([ad85bef](https://github.com/gravity-ui/websql-autocomplete/commit/ad85bef9292395dd605b31d25a098f63423d67d5))
* support most Redis string commands, rename suggestKeys to suggestStrings ([#217](https://github.com/gravity-ui/websql-autocomplete/issues/217)) ([a21f79b](https://github.com/gravity-ui/websql-autocomplete/commit/a21f79bd3652edb8eea32556c4e0d023b17d73c0))
* support Redis hash commands, add suggestHashes to autocomplete ([#223](https://github.com/gravity-ui/websql-autocomplete/issues/223)) ([2811872](https://github.com/gravity-ui/websql-autocomplete/commit/2811872d54b153bbd841091b4e0107a4f2664a5e))
* support Redis set commands, add suggestSets to autocomplete ([#221](https://github.com/gravity-ui/websql-autocomplete/issues/221)) ([f0291da](https://github.com/gravity-ui/websql-autocomplete/commit/f0291da972e642da62d75c08eeb228d12f7fb8ed))
* support Redis sorted set commands, add suggestSortedSets to autocomplete ([#222](https://github.com/gravity-ui/websql-autocomplete/issues/222)) ([1b2b39c](https://github.com/gravity-ui/websql-autocomplete/commit/1b2b39c353d9d478f7c513ced891329862100a9b))

## [10.3.0](https://github.com/gravity-ui/websql-autocomplete/compare/v10.2.1...v10.3.0) (2024-08-16)


### Features

* support cjs build ([#214](https://github.com/gravity-ui/websql-autocomplete/issues/214)) ([e1ae899](https://github.com/gravity-ui/websql-autocomplete/commit/e1ae89939c4b20515c04c6801aae47dfad0dacc3))

## [10.2.1](https://github.com/gravity-ui/websql-autocomplete/compare/v10.2.0...v10.2.1) (2024-08-13)


### Bug Fixes

* export shared types ([#211](https://github.com/gravity-ui/websql-autocomplete/issues/211)) ([9195b95](https://github.com/gravity-ui/websql-autocomplete/commit/9195b958a2865962241266e3767a6cd66826b863))

## [10.2.0](https://github.com/gravity-ui/websql-autocomplete/compare/v10.1.0...v10.2.0) (2024-08-13)


### Features

* add ability to extract redis commands from query ([#210](https://github.com/gravity-ui/websql-autocomplete/issues/210)) ([06520f7](https://github.com/gravity-ui/websql-autocomplete/commit/06520f768dc283397294d1e234a9a76723e7877b))
* add Redis autocomplete ([#209](https://github.com/gravity-ui/websql-autocomplete/issues/209)) ([41199c8](https://github.com/gravity-ui/websql-autocomplete/commit/41199c8b4c716e5c8914cd5c9d30728a99cefeda))
* basic Redis grammar, parseRedisQueryWithoutCursor function ([#207](https://github.com/gravity-ui/websql-autocomplete/issues/207)) ([584f902](https://github.com/gravity-ui/websql-autocomplete/commit/584f902bd3b7685fa069b55ed8cdd6145f14a65e))

## [10.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v10.0.0...v10.1.0) (2024-07-23)


### Features

* **YQL:** add tokenize method for YQL ([#205](https://github.com/gravity-ui/websql-autocomplete/issues/205)) ([8c2f69a](https://github.com/gravity-ui/websql-autocomplete/commit/8c2f69a05dd3308391f46624159074c3f44e8898))

## [10.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v9.1.1...v10.0.0) (2024-07-09)


### ⚠ BREAKING CHANGES

* modular assembly ([#202](https://github.com/gravity-ui/websql-autocomplete/issues/202))

## [9.1.1](https://github.com/gravity-ui/websql-autocomplete/compare/v9.1.0...v9.1.1) (2024-06-26)


### Bug Fixes

* add option to esbuild to prevent constructor names being changed, causing conflicts in parsers ([#198](https://github.com/gravity-ui/websql-autocomplete/issues/198)) ([987468a](https://github.com/gravity-ui/websql-autocomplete/commit/987468a67e0923ba4d48af917fb86ebc5e7bf67a))

## [9.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v9.0.0...v9.1.0) (2024-06-06)


### Features

* **YQL:** suggest simple types in expressions ([#194](https://github.com/gravity-ui/websql-autocomplete/issues/194)) ([6c81be6](https://github.com/gravity-ui/websql-autocomplete/commit/6c81be6e5ad61dfbd95fe02d56ffd9ce82728f97))

## [9.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v8.4.0...v9.0.0) (2024-06-04)


### ⚠ BREAKING CHANGES

* **YQL:** rename suggestTableSettings to suggestEntitySettings with type YQLEntity ([#192](https://github.com/gravity-ui/websql-autocomplete/issues/192)) ([fb478ce](https://github.com/gravity-ui/websql-autocomplete/commit/fb478cef1bf639e9e12ae3d4e5e3fa6f67a8fbc1))

## [8.4.0](https://github.com/gravity-ui/websql-autocomplete/compare/v8.3.0...v8.4.0) (2024-05-31)


### Features

* **YQL:** add table settings suggestions ([#190](https://github.com/gravity-ui/websql-autocomplete/issues/190)) ([fb450be](https://github.com/gravity-ui/websql-autocomplete/commit/fb450be94653d11522a8ee50c5efd3c1bd723789))

## [8.3.0](https://github.com/gravity-ui/websql-autocomplete/compare/v8.2.0...v8.3.0) (2024-05-31)


### Features

* **YQL:** suggest view and external table in select statements ([#188](https://github.com/gravity-ui/websql-autocomplete/issues/188)) ([416248c](https://github.com/gravity-ui/websql-autocomplete/commit/416248c63826cfe48dc516f5125e177e7d642007))

## [8.2.0](https://github.com/gravity-ui/websql-autocomplete/compare/v8.1.0...v8.2.0) (2024-05-30)


### Features

* **YQL:** improve suggestions calculation ([#184](https://github.com/gravity-ui/websql-autocomplete/issues/184)) ([71e9056](https://github.com/gravity-ui/websql-autocomplete/commit/71e90561ed3deb0d183da772139a4abc64981a67))

## [8.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v8.0.2...v8.1.0) (2024-05-02)


### Features

* suggest multiple tables with same name and different aliases ([#182](https://github.com/gravity-ui/websql-autocomplete/issues/182)) ([1d3fb82](https://github.com/gravity-ui/websql-autocomplete/commit/1d3fb820f647c5ba667ff664bd81667c5a7f705f))

## [8.0.2](https://github.com/gravity-ui/websql-autocomplete/compare/v8.0.1...v8.0.2) (2024-03-13)


### Bug Fixes

* **YQL:** should not suggest columns after FROM keyword ([#179](https://github.com/gravity-ui/websql-autocomplete/issues/179)) ([df467c5](https://github.com/gravity-ui/websql-autocomplete/commit/df467c51eda3e0a13d34266f795ac4213c0d4d3c))

## [8.0.1](https://github.com/gravity-ui/websql-autocomplete/compare/v8.0.0...v8.0.1) (2024-03-11)


### Bug Fixes

* should not suggest excess keywords if entity id equals to keyword in YQL autocomplete ([#177](https://github.com/gravity-ui/websql-autocomplete/issues/177)) ([23de65a](https://github.com/gravity-ui/websql-autocomplete/commit/23de65af04372c87cc7201c1ec055258eebf7970))

## [8.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v7.0.0...v8.0.0) (2024-03-11)


### ⚠ BREAKING CHANGES

* Support YQ dialect ([#173](https://github.com/gravity-ui/websql-autocomplete/issues/173))

### Features

* Support YQ dialect ([#173](https://github.com/gravity-ui/websql-autocomplete/issues/173)) ([24f51be](https://github.com/gravity-ui/websql-autocomplete/commit/24f51bea07d8fe657104ba12ae39cbd433457b3b))


### Bug Fixes

* rename YQ and YQL functions ([#175](https://github.com/gravity-ui/websql-autocomplete/issues/175)) ([2d1feef](https://github.com/gravity-ui/websql-autocomplete/commit/2d1feef47b8ae2a99ed5c51e2d3825fa1ac21d9a))

## [7.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v6.1.0...v7.0.0) (2024-03-06)


### ⚠ BREAKING CHANGES

* Add YQL language autocomplete ([#170](https://github.com/gravity-ui/websql-autocomplete/issues/170))

### Features

* Add YQL language autocomplete ([#170](https://github.com/gravity-ui/websql-autocomplete/issues/170)) ([7f07f3e](https://github.com/gravity-ui/websql-autocomplete/commit/7f07f3ef48b6ce6dcf00522d328732066aebadd4))

## [6.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v6.0.0...v6.1.0) (2024-03-05)


### Features

* Add role suggestions for MySql ([#165](https://github.com/gravity-ui/websql-autocomplete/issues/165)) ([eba7ac3](https://github.com/gravity-ui/websql-autocomplete/commit/eba7ac370f77f4bf39a102f449134fb0c164a162))
* Add user suggestions for MySql, role suggestions for PostgreSql ([#168](https://github.com/gravity-ui/websql-autocomplete/issues/168)) ([f329f54](https://github.com/gravity-ui/websql-autocomplete/commit/f329f54dc062a35a061e9b1de483b9d499b03b2a))

## [6.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v5.1.0...v6.0.0) (2024-02-28)


### ⚠ BREAKING CHANGES

* add table context to constraint suggestions ([#159](https://github.com/gravity-ui/websql-autocomplete/issues/159))

### Features

* add table context to constraint suggestions ([#159](https://github.com/gravity-ui/websql-autocomplete/issues/159)) ([23ee8dd](https://github.com/gravity-ui/websql-autocomplete/commit/23ee8dd9b68e9763783bca97d5ae3431ffd1c4f1))

## [5.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v5.0.0...v5.1.0) (2024-02-28)


### Features

* Add database suggestions ([#161](https://github.com/gravity-ui/websql-autocomplete/issues/161)) ([eaba501](https://github.com/gravity-ui/websql-autocomplete/commit/eaba50135b74492759e977070a5b8f2cbfec0e50))
* Add schema suggestions for postgresql ([#157](https://github.com/gravity-ui/websql-autocomplete/issues/157)) ([ceb9580](https://github.com/gravity-ui/websql-autocomplete/commit/ceb95805f3de0e2a1d4ce884ac47eac792a19bca))


### Bug Fixes

* Properly export specific database autocomplete results ([#152](https://github.com/gravity-ui/websql-autocomplete/issues/152)) ([b426a40](https://github.com/gravity-ui/websql-autocomplete/commit/b426a4002a242e324c3c083c4f3b31699f67170b))

## [5.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v4.3.0...v5.0.0) (2024-02-21)


### ⚠ BREAKING CHANGES

* separate AutocompleteParseResult for different databases ([#148](https://github.com/gravity-ui/websql-autocomplete/issues/148))

### Features

* separate AutocompleteParseResult for different databases ([#148](https://github.com/gravity-ui/websql-autocomplete/issues/148)) ([34d5a2b](https://github.com/gravity-ui/websql-autocomplete/commit/34d5a2bdf17ae04267d3d4444753fd13cb57012b))

## [4.3.0](https://github.com/gravity-ui/websql-autocomplete/compare/v4.2.0...v4.3.0) (2024-02-19)


### Features

* add trigger suggestions to mysql, postgresql ([#139](https://github.com/gravity-ui/websql-autocomplete/issues/139)) ([f09f472](https://github.com/gravity-ui/websql-autocomplete/commit/f09f4725b8330d946f1c829eb4163822a69242d5))


### Bug Fixes

* fix 'DROP INDEX test_index |' suggesting even more indexes ([#142](https://github.com/gravity-ui/websql-autocomplete/issues/142)) ([36d92fb](https://github.com/gravity-ui/websql-autocomplete/commit/36d92fbb5930c6dbb68a6eddd42f7f61ba136e4f))

## [4.2.0](https://github.com/gravity-ui/websql-autocomplete/compare/v4.1.0...v4.2.0) (2024-02-16)


### Features

* support suggestIndexes in AutocompleteParseResult ([#138](https://github.com/gravity-ui/websql-autocomplete/issues/138)) ([87fc174](https://github.com/gravity-ui/websql-autocomplete/commit/87fc1744918154760ad798abc3e45644cc114008))


### Bug Fixes

* broken psql super class throwing errors on function creation ([#136](https://github.com/gravity-ui/websql-autocomplete/issues/136)) ([c86c4a4](https://github.com/gravity-ui/websql-autocomplete/commit/c86c4a4bd25b5adc10abd33149e95819b954858f))
* postgresql alter view columns suggestions ([#134](https://github.com/gravity-ui/websql-autocomplete/issues/134)) ([ed60a24](https://github.com/gravity-ui/websql-autocomplete/commit/ed60a24e20158ab1baa2bd62ada4551b8e0f88bf))

## [4.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v4.0.1...v4.1.0) (2024-02-15)


### Features

* suggest column aliases ([#127](https://github.com/gravity-ui/websql-autocomplete/issues/127)) ([2f338ca](https://github.com/gravity-ui/websql-autocomplete/commit/2f338caab338b901c30e23361b9304ed9e65308a))

## [4.0.1](https://github.com/gravity-ui/websql-autocomplete/compare/v4.0.0...v4.0.1) (2024-02-13)


### Bug Fixes

* package name ([#124](https://github.com/gravity-ui/websql-autocomplete/issues/124)) ([a754194](https://github.com/gravity-ui/websql-autocomplete/commit/a754194f668a8e415daf432d5cf3faf21e2333a9))

## [4.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v3.0.0...v4.0.0) (2024-02-13)


### ⚠ BREAKING CHANGES

* New version of autocomplete based on code completion on ANTLR4 grammars

## [3.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v2.1.0...v3.0.0) (2023-12-07)


### ⚠ BREAKING CHANGES

* Update interfaces, rename generic sql parser to mysql ([#118](https://github.com/gravity-ui/websql-autocomplete/issues/118))

### Bug Fixes

* make engine text reliable ([#109](https://github.com/gravity-ui/websql-autocomplete/issues/109)) ([ad88671](https://github.com/gravity-ui/websql-autocomplete/commit/ad88671e3a66c58cb9625427635987be5dac9fe8))
* remove duplicate `SubQuery` interface ([#113](https://github.com/gravity-ui/websql-autocomplete/issues/113)) ([4510693](https://github.com/gravity-ui/websql-autocomplete/commit/451069325ad04db77dd9cef70c19d508e54a349c))

## [2.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v2.0.0...v2.1.0) (2023-12-05)


### Features

* add CommonSuggestion and JoinsSuggestion types, migrate postgresql tests to typescript ([#105](https://github.com/gravity-ui/websql-autocomplete/issues/105)) ([36b291c](https://github.com/gravity-ui/websql-autocomplete/commit/36b291c28bc0dfd69e46feac07da6812a85831e4))
* add eslint ci, fix eslint errors ([#97](https://github.com/gravity-ui/websql-autocomplete/issues/97)) ([2c66e7a](https://github.com/gravity-ui/websql-autocomplete/commit/2c66e7a46b5e790557efe2b53ae4a207e7b1b4d1))
* define database StatementPart, add identifierChain to TablesSuggestion, remove useless totos, migrate drop tests to typescript ([#96](https://github.com/gravity-ui/websql-autocomplete/issues/96)) ([47a18c2](https://github.com/gravity-ui/websql-autocomplete/commit/47a18c272db9f00dad2a0823eb2c5bf000151866))
* define FiltersSuggestion, FunctionsSuggestion, ValuesSuggestion, Colref, migrate update table tests to typescript ([#99](https://github.com/gravity-ui/websql-autocomplete/issues/99)) ([4b99563](https://github.com/gravity-ui/websql-autocomplete/commit/4b995634e1a82664f7eae1df91b48763c5a26eb9))
* define suggestColRefKeywords, suggestEngines, add typechecking ci ([#95](https://github.com/gravity-ui/websql-autocomplete/issues/95)) ([f09f370](https://github.com/gravity-ui/websql-autocomplete/commit/f09f370319d0b8b13cffa6d0bd6d8c0269008b95))
* define useDatabase, add prependQuestionMark and prependFrom to DatabasesSuggestion, migrate use and set tests to typescript ([#101](https://github.com/gravity-ui/websql-autocomplete/issues/101)) ([7ec60ae](https://github.com/gravity-ui/websql-autocomplete/commit/7ec60ae846df2253a5696e9acbe0dc341cc605e2))
* extend StatementPart, make TestCase fields optional, migrate location tests to typescript and move files to select folder ([#107](https://github.com/gravity-ui/websql-autocomplete/issues/107)) ([8b6b2c4](https://github.com/gravity-ui/websql-autocomplete/commit/8b6b2c43bc17b71ff83b5fcedc045dc68b9014d6))
* migrate truncate table tests to typescript ([#102](https://github.com/gravity-ui/websql-autocomplete/issues/102)) ([7d7d38b](https://github.com/gravity-ui/websql-autocomplete/commit/7d7d38be65adec188d1f51c7679700779b3833c7))
* move AggregateFunctionsSuggestion to a separate interface, refactor general parser create tests ([#92](https://github.com/gravity-ui/websql-autocomplete/issues/92)) ([08e8c26](https://github.com/gravity-ui/websql-autocomplete/commit/08e8c26982ec2e62a3951234f0db014329070741))
* type generator and move to single package.json ([#93](https://github.com/gravity-ui/websql-autocomplete/issues/93)) ([a5ac8e9](https://github.com/gravity-ui/websql-autocomplete/commit/a5ac8e9f889e9c5b6419a160c4bb4cd97156946d))
* update parse result types, properly type parser-extension ([#103](https://github.com/gravity-ui/websql-autocomplete/issues/103)) ([8dcaf65](https://github.com/gravity-ui/websql-autocomplete/commit/8dcaf652d8fd2ccf89677d09c07bd932a2ce95b4))

## [2.0.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.22.0...v2.0.0) (2023-11-28)


### ⚠ BREAKING CHANGES

* rename sql-autocomplete-parsers to websql-autocomplete ([#88](https://github.com/gravity-ui/websql-autocomplete/issues/88))

### Features

* rename sql-autocomplete-parsers to websql-autocomplete ([#88](https://github.com/gravity-ui/websql-autocomplete/issues/88)) ([123d585](https://github.com/gravity-ui/websql-autocomplete/commit/123d5852c76c643a67d0cad1768c8b1e4abba188))

## [1.22.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.21.0...v1.22.0) (2023-09-05)


### Features

* actualise clickhouse data types ([#82](https://github.com/gravity-ui/websql-autocomplete/issues/82)) ([e16505a](https://github.com/gravity-ui/websql-autocomplete/commit/e16505aef7bfdcc5d1cdf5d99c18ea24f1a74c22))

## [1.21.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.20.0...v1.21.0) (2023-08-11)


### Features

* Support `CREATE TABLE` with `ENGINE` syntax for ClickHouse ([#78](https://github.com/gravity-ui/websql-autocomplete/issues/78)) ([759b642](https://github.com/gravity-ui/websql-autocomplete/commit/759b642daaed763a11c59c8c22994247574f6555))

## [1.20.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.19.0...v1.20.0) (2023-08-10)


### Features

* Support non-ordered `LIMIT` and `OFFSET` ([#76](https://github.com/gravity-ui/websql-autocomplete/issues/76)) ([049a46e](https://github.com/gravity-ui/websql-autocomplete/commit/049a46e54501df54857b53b31123801dc9fa2ff1))

## [1.19.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.18.0...v1.19.0) (2023-08-09)


### Features

* Support `OFFSET` for `PostgreSQL` ([#71](https://github.com/gravity-ui/websql-autocomplete/issues/71)) ([7834158](https://github.com/gravity-ui/websql-autocomplete/commit/78341587e1a4b42d007b2b04b893722550fbaf76))

## [1.18.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.17.0...v1.18.0) (2023-08-08)


### Features

* Separate PostgreSQL parser ([#69](https://github.com/gravity-ui/websql-autocomplete/issues/69)) ([a005dce](https://github.com/gravity-ui/websql-autocomplete/commit/a005dcebab879c50c5ff7cc2f56f8d3edd2fe63d))

## [1.17.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.16.0...v1.17.0) (2023-08-07)


### Features

* handle UPDATE errors with SET ([#65](https://github.com/gravity-ui/websql-autocomplete/issues/65)) ([ceb0dff](https://github.com/gravity-ui/websql-autocomplete/commit/ceb0dffcbcb439c680457efacfc5f74563a55b1e))

## [1.16.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.15.0...v1.16.0) (2023-08-07)


### Features

* Handle errors for `INSERT` template ([#62](https://github.com/gravity-ui/websql-autocomplete/issues/62)) ([c6af390](https://github.com/gravity-ui/websql-autocomplete/commit/c6af390f45878afaf577eb65b98d841b1f00286b))

## [1.15.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.14.0...v1.15.0) (2023-07-26)


### Features

* Column suggestions for `INSERT` query ([#60](https://github.com/gravity-ui/websql-autocomplete/issues/60)) ([fd02a6b](https://github.com/gravity-ui/websql-autocomplete/commit/fd02a6b421cea3b315958d8abd043e8e095bd2a7))

## [1.14.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.13.0...v1.14.0) (2023-07-24)


### Features

* Support column names syntax for `INSERT` query ([#58](https://github.com/gravity-ui/websql-autocomplete/issues/58)) ([d95843a](https://github.com/gravity-ui/websql-autocomplete/commit/d95843a23189031450792552f5cbb001434954db))

## [1.13.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.12.0...v1.13.0) (2023-07-14)


### Features

* move npm ci installation for generator to a script ([#54](https://github.com/gravity-ui/websql-autocomplete/issues/54)) ([dadded4](https://github.com/gravity-ui/websql-autocomplete/commit/dadded40e5695953c59fe0cc829e2fac3a7099b5))
* remove postinstall script, update readme.md ([#53](https://github.com/gravity-ui/websql-autocomplete/issues/53)) ([2ac6e20](https://github.com/gravity-ui/websql-autocomplete/commit/2ac6e20f066ba72d023aff7d4288bc6d1dbeb59c))
* restore postinstall script, make it execute only when we're not installed as dependency ([#56](https://github.com/gravity-ui/websql-autocomplete/issues/56)) ([16a7efb](https://github.com/gravity-ui/websql-autocomplete/commit/16a7efbf886bbd6fc28a14c991a872ca622f8c0a))

## [1.12.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.11.0...v1.12.0) (2023-07-14)


### Features

* remove debug field from Parser.parseSql ([#51](https://github.com/gravity-ui/websql-autocomplete/issues/51)) ([304cc96](https://github.com/gravity-ui/websql-autocomplete/commit/304cc96ed052652b7f939b31d6cac86d517cba7a))

## [1.11.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.10.0...v1.11.0) (2023-07-11)


### Features

* specify locations in ParseResult ([#48](https://github.com/gravity-ui/websql-autocomplete/issues/48)) ([bf348b8](https://github.com/gravity-ui/websql-autocomplete/commit/bf348b8efb1d7b2a5c44787299aaf57ae916e7ad))

## [1.10.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.9.0...v1.10.0) (2023-07-10)


### Features

* expand suggestTables interface ([#45](https://github.com/gravity-ui/websql-autocomplete/issues/45)) ([e312358](https://github.com/gravity-ui/websql-autocomplete/commit/e312358d031de933a89c202d917c582fc63124a5))

## [1.9.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.8.0...v1.9.0) (2023-07-07)


### Features

* add and integrate suggestSnippet method ([#43](https://github.com/gravity-ui/websql-autocomplete/issues/43)) ([f1eb102](https://github.com/gravity-ui/websql-autocomplete/commit/f1eb102fa17ee14500cf946b6895b63abef5b603))

## [1.8.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.7.0...v1.8.0) (2023-06-23)


### Features

* support explain statement ([#30](https://github.com/gravity-ui/websql-autocomplete/issues/30)) ([27aef7c](https://github.com/gravity-ui/websql-autocomplete/commit/27aef7c00d5a3fb247d9ddb55819607881ba8c30))

## [1.7.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.6.1...v1.7.0) (2023-06-21)


### Features

* specify type for ParseResult.suggestAggregateFunctions ([#33](https://github.com/gravity-ui/websql-autocomplete/issues/33)) ([b9e9dbd](https://github.com/gravity-ui/websql-autocomplete/commit/b9e9dbdce90582e46093d3e31b30beb55a1ca31b))
* specify type for suggestColumnAliases ([#36](https://github.com/gravity-ui/websql-autocomplete/issues/36)) ([d18fcd3](https://github.com/gravity-ui/websql-autocomplete/commit/d18fcd3bcd595bd18a09001ec0117c125a8ef0e5))

## [1.6.1](https://github.com/gravity-ui/websql-autocomplete/compare/v1.6.0...v1.6.1) (2023-06-15)


### Bug Fixes

* fix column suggestions for delete statement ([#27](https://github.com/gravity-ui/websql-autocomplete/issues/27)) ([7d5c916](https://github.com/gravity-ui/websql-autocomplete/commit/7d5c91674554f98b5e05e0f50becd1c80abaed01))

## [1.6.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.5.0...v1.6.0) (2023-06-07)


### Features

* add newline just for the release ([#25](https://github.com/gravity-ui/websql-autocomplete/issues/25)) ([cc95a05](https://github.com/gravity-ui/websql-autocomplete/commit/cc95a056c5077d1ede897a8d071b958103d216cf))

## [1.5.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.4.0...v1.5.0) (2023-06-06)


### Features

* add delete statement suggestions ([34f22e0](https://github.com/gravity-ui/websql-autocomplete/commit/34f22e06f3db322418c6f706eec5d79a13b4b018)), ([d4ba052](https://github.com/gravity-ui/websql-autocomplete/commit/d4ba052db182bf1719c3d288de7cf1fcaca80e16))

## [1.4.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.3.0...v1.4.0) (2023-06-06)


### Features

* add alias for table interface ([12920a3](https://github.com/gravity-ui/websql-autocomplete/commit/12920a37e79d0a2021e90d22780bddc2ee83e3f9))

## [1.3.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.2.0...v1.3.0) (2023-06-06)


### Features

* expand ParseResult interface ([7235b0d](https://github.com/gravity-ui/websql-autocomplete/commit/7235b0dce5d27a2385c1253f07fce2fd2ae56922))

## [1.2.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.1.1...v1.2.0) (2023-06-05)


### Features

* support 'DELETE FROM mytable' for genericAutocompleteParser (65e0c06)

## [1.1.1](https://github.com/gravity-ui/websql-autocomplete/compare/v1.1.0...v1.1.1) (2023-06-01)


### Bug Fixes

* ts-ignore genericAutocompleteParser import ([8590b60](https://github.com/gravity-ui/websql-autocomplete/commit/8590b607eefe647af1da9f99c86679cd524a8924))

## [1.1.0](https://github.com/gravity-ui/websql-autocomplete/compare/v1.0.0...v1.1.0) (2023-06-01)


### Features

* bump version ([d0c0038](https://github.com/gravity-ui/websql-autocomplete/commit/d0c00380d6c54da1793e8a09715a7790601ff968))

## 1.0.0 (2023-06-01)


### Features

* add cursorSymbol to src/parsing/index.ts ([d66d357](https://github.com/gravity-ui/websql-autocomplete/commit/d66d357b9807183cc1163e833902ff7ab76c217e))
* make debug parameter for parseGenericSql optional ([631811b](https://github.com/gravity-ui/websql-autocomplete/commit/631811b3da59a66706bc8711a3ddbbb5a2871cf6))


### Bug Fixes

* fix genericAutocompleteParser.test.ts tests ([0f8b51c](https://github.com/gravity-ui/websql-autocomplete/commit/0f8b51c09b0efe2d4807e1118c949f03647dfa10))
* fix src/parsing/test/testing.ts type error ([240b6c4](https://github.com/gravity-ui/websql-autocomplete/commit/240b6c4c7ae168035059d57c55e8e4e4a60641a8))
* move parsers/test/testings.js to parsers/test/testing.ts ([a803a58](https://github.com/gravity-ui/websql-autocomplete/commit/a803a58b3c092ef34a871e19de8e86cfb408bdb4))
* remove aceRegex, parserFileRegex from babel, move root directories to src ([4cde182](https://github.com/gravity-ui/websql-autocomplete/commit/4cde18276202eaae83d558d11cee9a0c7cf0c79f))
* remove unnecessary files from babel.config.js, move it to babel.config.json, remove some deps ([291bd96](https://github.com/gravity-ui/websql-autocomplete/commit/291bd96abcff781c4011f50508db6802afdb28ab))
* update NOTICE.txt ([1735cd1](https://github.com/gravity-ui/websql-autocomplete/commit/1735cd1d4518e94a29bde12207a40b804bd64f5f))
