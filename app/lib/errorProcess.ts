export const translateErrors = (err?: any, raw?: any) => {
  if (raw) {
    if (raw?.includes(`voucher date cannot be earlier than first voucher`)) {
      return "نمیتوانید قبل از سند افتتاحیه سند ثبت کنید";
    }
  }
  if (err?.originalStatus == 401) {
    if (
      err?.data ==
      `crypto/bcrypt: hashedPassword is not the hash of the given password\n`
    ) {
      return "ایمیل با پسورد مطابقت ندارد";
    }
    return "شما اختیارات لازم را ندارید";
  }
  if (err?.originalStatus == 400) {
    if (
      String(err?.data)?.includes(
        `duplicate key value violates unique constraint "products_name_key"`,
      )
    ) {
      return "نام کالا تکراری است";
    }
    if (
      String(err?.data)?.includes(
        ` violates foreign key constraint \"parameters_parameter_group_id_fkey\" `,
      )
    ) {
      return "برای این دسته بندی پارامتر تعریف شده است";
    }
    if (
      String(err?.data)?.includes(
        `violates foreign key constraint \"products_category_id_fkey\"`,
      )
    ) {
      return "برای این دسته بندی کالا تعریف شده است";
    }
    if (
      String(err?.data)?.includes(
        `violates foreign key constraint "fk_categories_parent" on table "categories"`,
      )
    ) {
      return "این دسته بندی دارای زیر دسته است";
    }
    if (
      String(err?.data)?.includes(
        `update or delete on table "banks" violates foreign key constraint "fk_check_bands_bank" on table "check_bands"`,
      )
    ) {
      return "برای این بانک دسته چک تعریف شده است";
    }
    if (
      String(err?.data)?.includes(
        `duplicate key value violates unique constraint "accounts_code_key"`,
      )
    ) {
      return "کد سرفصل تکراری است";
    }
    if (String(err?.data)?.includes(`unique constraint \"users_email_key\"`)) {
      return "ایمیل تکراری است";
    }
    if (
      String(err?.data)?.includes(`unique constraint \"categories_name_key\"`)
    ) {
      return "نام دسته بندی تکراری است";
    }
    if (
      String(err?.data)?.includes(
        `duplicate key value violates unique constraint "persons_phone_number_key"`,
      )
    ) {
      return "شماره تلفن تکراری است";
    }
    if (
      String(err?.data)?.includes(
        ` update or delete on table "check_bands" violates foreign key constraint "fk_checks_check_band" on table "checks"`,
      )
    ) {
      return "از این دسته چک،چک ثبت شده است";
    }
  }
  return JSON.stringify(err);
};
