package org.example;

public record Dispositivo
    (long idDispositivo,
    String nomeDispositivo,
    String localizacao,
    String tipoDipositivo,
    int gatewayPai)
{
    public Dispositivo(String nomeDispositivo, String localizacao, String tipoDipositivo, int gatewayPai) {
        this(0, nomeDispositivo, localizacao, tipoDipositivo, gatewayPai);
    }
}