package org.example;


import com.sun.net.httpserver.*;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;


public class Main {
    private static final RegistroDAO DAO = new RegistroDAO();
    private static final DispositivoDAO DAOdis = new DispositivoDAO();
    private static final AtuadoresDAO DAOatu = new AtuadoresDAO();

    public static void main(String[] args) throws Exception {
        Link.testarConexao();
        HttpServer servidor = HttpServer.create(new InetSocketAddress("0.0.0.0", 8080), 0);
        servidor.createContext("/api/atmosfera4", Main::managerMethods);
        Path folderFrontEnd = Path.of("../front-end").toAbsolutePath().normalize();

        if (!Files.isDirectory(folderFrontEnd)) {
            throw new IllegalStateException("FrontEnd não encontrado em: " + folderFrontEnd);
        }
        //HttpHandler: trata requisições HTTP
        //SimpleFileServer: ferramenta do JDK arquivos estáticos
        HttpHandler archives = SimpleFileServer.createFileHandler(folderFrontEnd);
        servidor.createContext("/", exchange -> {
            if (exchange.getRequestURI().getPath().equals("/")) {
                exchange.getResponseHeaders().set("Location", "/index.html");
                exchange.sendResponseHeaders(302, -1);
                exchange.close();
                return;
            }
            archives.handle(exchange);
        });
        //Executors: classe para administrar grupos de threads
        //newFixedThreadPool: gerenciador de threads
        servidor.setExecutor(Executors.newFixedThreadPool(8));
        servidor.start();
        System.out.println("Página aberta em: http://localhost:8080");
    }

    private static void managerMethods(HttpExchange http) throws IOException {
        //Permitir que Android e outros clientes acessem a API
        http.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        http.getResponseHeaders().set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        http.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type");

        try {
            if (http.getRequestMethod().equals("OPTIONS")) {
                http.sendResponseHeaders(204, -1);
                http.close();
            } else if (http.getRequestMethod().equals("GET")) {
                listar(http);
            } else if (http.getRequestMethod().equals("POST")) {
                cadastrar(http);
                cadastrarDisp(http);
                cadastrarAtuador(http);
            } else {
                http.getResponseHeaders().set("Allow", "GET, POST, OPTIONS");
                respond(http, 405, "{\"Erro\":\"Método não permitido\"}");
            }
        } catch (SQLException erro) {
            erro.printStackTrace();
            respond(http, 500, "{\"Erro\":\"Erro ao acessar o banco\"}");
        } catch (Exception erro) {
            erro.printStackTrace();
            respond(http, 500, "{\"Erro\":\"Erro interno\"}");
        }
    }

    private static void listar(HttpExchange http) throws IOException, SQLException {
        //StringBuilder: classe para construir e alterar texto sem criar novas Strings
        List<Registro> registros = DAO.listar();
        StringBuilder json = new StringBuilder("[");
        for (int i = 0; i < registros.size(); i++) {
            if (i > 0) {
                json.append(",");
            }
            json.append(registros.get(i).toJson());
        }
        json.append("]");
        respond(http, 200, json.toString());
    }

    private static Map<String, String> readForm(HttpExchange http) throws IOException {
        String body = new String(
                http.getRequestBody().readAllBytes(), StandardCharsets.UTF_8
        );
        Map<String, String> data = new HashMap<>();

        for (String field : body.split("&")) {
            String[] parts = field.split("=", 2);
            String name = URLDecoder.decode(parts[0], StandardCharsets.UTF_8);
            String value = parts.length >= 2
                    ? URLDecoder.decode(parts[1], StandardCharsets.UTF_8) : "";
            data.put(name, value);
        }
        return data;
    }

    private static void cadastrar(HttpExchange http) throws IOException, SQLException {
        Map<String, String> data = readForm(http);
        try {
            String time_stamp = String.valueOf(data.getOrDefault("timeStamp", "")).trim();
            String data_hora = String.valueOf(data.getOrDefault("dataHora", "")).trim();
            double temperatura = Double.parseDouble(data.getOrDefault("celsius", ""));
            double umidade = Double.parseDouble(data.getOrDefault("umidade", ""));
            double pressao = Double.parseDouble(data.getOrDefault("pressao", ""));
            double altitude = Double.parseDouble(data.getOrDefault("altitude", ""));
            double luminosidade = Double.parseDouble(data.getOrDefault("luminosidade", ""));
            double velocidade_vento = Double.parseDouble(data.getOrDefault("velVento", ""));
            double direcao_vento = Double.parseDouble(data.getOrDefault("dirVento", ""));
            double intensidade_wifi = Double.parseDouble(data.getOrDefault("intenWifi", ""));
            int id_dispositivo_fk = Integer.parseInt(data.getOrDefault("idDispositivoFk", ""));

            if (time_stamp.isEmpty() || data_hora.isEmpty()) {
                respond(http, 400, "{\"Erro\":\"Preencha todos os campos\"}");
                return;
            }
            DAO.cadastrar(new Registro(time_stamp, data_hora, temperatura, umidade, pressao, altitude, luminosidade, velocidade_vento, direcao_vento, intensidade_wifi, id_dispositivo_fk));
            respond(http, 201, "{\"mensagem\":\"Cadastrado com sucesso\"}");
        } catch (NumberFormatException e) {
            respond(http, 400, "{\"Erro\":\"Campo numérico inválido\"}");
        }
    }

    private static void cadastrarDisp(HttpExchange http) throws IOException, SQLException{
        Map<String, String> data = readForm(http);
        try{
            String nome_dispositivo = String.valueOf(data.getOrDefault("nomeDispositivo", "")).trim();
            String tipo_dispositivo = String.valueOf(data.getOrDefault("tipoDispositivo", "")).trim();
            String localizacao = String.valueOf(data.getOrDefault("localizacao", "")).trim();
            int gatewayPai = Integer.parseInt(data.getOrDefault("gatewayPai", ""));
            DAOdis.cadastrar(new Dispositivo(nome_dispositivo, localizacao, tipo_dispositivo, gatewayPai));
            respond(http, 201, "{\"mensagem\":\"Cadastrado com sucesso\"}");
        }catch (NumberFormatException e) {
            respond(http, 400, "{\"Erro\":\"Campo numérico inválido\"}");
        }
    }

    private static void cadastrarAtuador(HttpExchange http) throws IOException, SQLException{
        Map<String, String> data = readForm(http);
        try{
            String nomeAtuador = String.valueOf(data.getOrDefault("nomeAtuador", "")).trim();
            boolean statusAtuador = Boolean.parseBoolean(data.getOrDefault("statusAtuador", "").trim());
            String ultimoComando = String.valueOf(data.getOrDefault("ultimoComando", "")).trim();
            int id_dispositivo_fk = Integer.parseInt(data.getOrDefault("idDispositivoFk", ""));
            DAOatu.cadastrar(new Atuadores(nomeAtuador, statusAtuador, ultimoComando, id_dispositivo_fk));
            respond(http, 201, "{\"mensagem\":\"Cadastrado com sucesso\"}");
        }catch (NumberFormatException e) {
            respond(http, 400, "{\"Erro\":\"Campo numérico inválido\"}");
        }
    }

    private static void respond(HttpExchange http, int status, String message) throws IOException {
        respond(http, status, message, "application/json");
    }

    private static void respond(HttpExchange http, int status, String message, String type) throws IOException {
        byte[] response = message.getBytes(StandardCharsets.UTF_8);
        http.getResponseHeaders().set("Content-Type", type + "; charset=UTF-8");
        http.sendResponseHeaders(status, response.length);
        http.getResponseBody().write(response);
        http.close();
    }
}