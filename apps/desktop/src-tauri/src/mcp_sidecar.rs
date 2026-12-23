use std::env;
use std::path::PathBuf;

#[tauri::command]
pub fn mcp_sidecar_path() -> Result<String, String> {
    let executable = env::current_exe().map_err(|error| error.to_string())?;
    let directory = executable
        .parent()
        .ok_or_else(|| "could not resolve the desktop install directory".to_string())?;
    let sidecar = directory.join(sidecar_file_name());

    if sidecar.is_file() {
        return Ok(sidecar.to_string_lossy().into_owned());
    }

    Err(format!(
        "bundled geo-lens-mcp was not found at {}",
        sidecar.display()
    ))
}

fn sidecar_file_name() -> PathBuf {
    if cfg!(windows) {
        PathBuf::from("geo-lens-mcp.exe")
    } else {
        PathBuf::from("geo-lens-mcp")
    }
}
