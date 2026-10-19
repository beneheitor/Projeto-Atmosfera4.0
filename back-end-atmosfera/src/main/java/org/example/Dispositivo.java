package org.example;

public class Dispositivo {
    private long idDispositivo;
    private String nomeDispositivo;
    private String localizacao;
    private String tipoDipositivo;
    private int gatewayPai;

    public Dispositivo(String nomeDispositivo, String localizacao, String tipoDipositivo, int gatewayPai) {
        this.nomeDispositivo = nomeDispositivo;
        this.localizacao = localizacao;
        this.tipoDipositivo = tipoDipositivo;
        this.gatewayPai = gatewayPai;
    }

    public long getIdDispositivo() {
        return idDispositivo;
    }

    public String getNomeDispositivo() {
        return nomeDispositivo;
    }

    public String getLocalizacao() {
        return localizacao;
    }

    public String getTipoDipositivo() {
        return tipoDipositivo;
    }

    public int getGatewayPai() {
        return gatewayPai;
    }
}
