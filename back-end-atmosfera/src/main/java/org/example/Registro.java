package org.example;

public class Registro {
    private long id_registro;
    private int id_dispositivo_fk;
    private String timestamp;
    private float temperatura;
    private float umidade;
    private float pressao;
    private float altitude;
    private float luminosidade;
    private float velocidade_vento;
    private float direcao_vento;
    private float intensidade_wifi;

    public Registro(long id_registro, int id_dispositivo_fk, String timestamp, float temperatura, float umidade, float pressao, float altitude, float luminosidade, float velocidade_vento, float direcao_vento, float intensidade_wifi) {
        this.id_registro = id_registro;
        this.id_dispositivo_fk = id_dispositivo_fk;
        this.timestamp = timestamp;
        this.temperatura = temperatura;
        this.umidade = umidade;
        this.pressao = pressao;
        this.altitude = altitude;
        this.luminosidade = luminosidade;
        this.velocidade_vento = velocidade_vento;
        this.direcao_vento = direcao_vento;
        this.intensidade_wifi = intensidade_wifi;
    }

    public long getId_registro() {
        return id_registro;
    }

    public int getId_dispositivo_fk() {
        return id_dispositivo_fk;
    }

    public String getTimestamp() {
        return timestamp;
    }

    public float getTemperatura() {
        return temperatura;
    }

    public float getUmidade() {
        return umidade;
    }

    public float getPressao() {
        return pressao;
    }

    public float getAltitude() {
        return altitude;
    }

    public float getLuminosidade() {
        return luminosidade;
    }

    public float getVelocidade_vento() {
        return velocidade_vento;
    }

    public float getDirecao_vento() {
        return direcao_vento;
    }

    public float getIntensidade_wifi() {
        return intensidade_wifi;
    }
}


