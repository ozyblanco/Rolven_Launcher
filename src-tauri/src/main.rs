use std::process::Command;
use std::path::Path;
use std::fs::File;
use std::io::{copy, Read, Write}; // Necesario para la descarga
use zip::ZipArchive;

#[tauri::command]
fn check_installation(path: String) -> bool {
    Path::new(&format!("{}\\gta_sa.exe", path)).exists()
}

#[tauri::command]
fn download_and_extract(url: String, dest_path: String) -> Result<(), String> {
    // 1. Descargar el archivo
    let mut response = reqwest::blocking::get(&url).map_err(|e| e.to_string())?;
    let mut dest = File::create("temp.zip").map_err(|e| e.to_string())?;
    copy(&mut response, &mut dest).map_err(|e| e.to_string())?;

    // 2. Extraer
    let file = File::open("temp.zip").map_err(|e| e.to_string())?;
    let mut archive = ZipArchive::new(file).map_err(|e| e.to_string())?;
    
    // Crear carpeta si no existe
    std::fs::create_dir_all(&dest_path).map_err(|e| e.to_string())?;
    archive.extract(&dest_path).map_err(|e| e.to_string())?;
    
    // 3. Borrar el zip temporal
    let _ = std::fs::remove_file("temp.zip");
    Ok(())
}

#[tauri::command]
fn launch_samp(ip: String, port: String, nickname: String, path: String) {
    Command::new(format!("{}\\samp.exe", path))
        .arg(format!("{}:{}", ip, port))
        .arg("-n").arg(nickname)
        .current_dir(path)
        .spawn()
        .expect("Error al ejecutar SAMP");
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![check_installation, download_and_extract, launch_samp])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}