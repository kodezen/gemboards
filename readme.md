# StoreEngine

**Install Dependencies**
```shell
composer install
```

**WP CLI Generation**
```shell
wp zenboards generate --projects=1 --boards=1 --cards=2000 --users=2
```

**Testing**

```sh
bash bin/install-wp-tests.sh <test_db_name> <db_username> <db_password> localhost latest
```

```sh
composer test
```
