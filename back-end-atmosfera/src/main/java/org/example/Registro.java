package org.example;

public class Registro {
    private long id_registro;
    private int id_dispositivo_fk;
    private String timestamp;
    private double temperatura;
    private double umidade;
    private double pressao;
    private double altitude;
    private double luminosidade;
    private double velocidade_vento;
    private double direcao_vento;
    private double intensidade_wifi;

    public Registro(String timestamp,   double temperatura, double umidade, double pressao, double altitude, double luminosidade, double velocidade_vento, double direcao_vento, double intensidade_wifi, int id_dispositivo_fk) {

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

    public double getTemperatura() {
        return temperatura;
    }

    public double getUmidade() {
        return umidade;
    }

    public double getPressao() {
        return pressao;
    }

    public double getAltitude() {
        return altitude;
    }

    public double getLuminosidade() {
        return luminosidade;
    }

    public double getVelocidade_vento() {
        return velocidade_vento;
    }

    public double getDirecao_vento() {
        return direcao_vento;
    }

    public double getIntensidade_wifi() {
        return intensidade_wifi;
    }
}


