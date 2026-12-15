const SERVICE: &str = "geo-lens";

#[tauri::command]
pub fn get_secret(account: String) -> Result<Option<String>, String> {
    let entry = keyring::Entry::new(SERVICE, &account).map_err(|error| error.to_string())?;
    match entry.get_password() {
        Ok(value) => Ok(Some(value)),
        Err(keyring::Error::NoEntry) => Ok(None),
        Err(error) => Err(error.to_string()),
    }
}

#[tauri::command]
pub fn set_secret(account: String, value: String) -> Result<(), String> {
    let entry = keyring::Entry::new(SERVICE, &account).map_err(|error| error.to_string())?;
    if value.trim().is_empty() {
        return match entry.delete_credential() {
            Ok(()) => Ok(()),
            Err(keyring::Error::NoEntry) => Ok(()),
            Err(error) => Err(error.to_string()),
        };
    }

    entry
        .set_password(&value)
        .map_err(|error| error.to_string())
}
