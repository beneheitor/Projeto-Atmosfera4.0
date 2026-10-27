package org.example;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.SimpleFileServer;

import java.io.IOException;
import java.io.InputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.SQLException;
import java.util.List;
import java.util.concurrent.Executors;


public class Main{
    private static final RegistroDAO DAO = new RegistroDAO();

    public static void main(String[] args) throws Exception {
        Link.testarConexao();
        HttpServer servidor = HttpServer.create(new InetSocketAddress("0.0.0.0", 8080), 0);

        servidor.createContext("/api/atmosfera4", Main::managerMethods);
        servidor.createContext("/", Main::openPage);
        servidor.start();

        System.out.println("Mural aberto em: http://localhost:8080");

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
            } else {
                http.getResponseHeaders().set("Allow", "GET, POST, OPTIONS");
                respond(http, 405, "{\"Erro\":\"Método não permitido\"}");
            }
        } catch (SQLException erro) {
            erro.printStackTrace();
            respond(http, 500, "{\"Erro\":\"Erro ao acessar o banco\"}");
        }
    }

    private static void openPage(HttpExchange http) throws IOException {
        HttpServer servidor = HttpServer.create(new InetSocketAddress("0.0.0.0", 8080), 0);


        if (!http.getRequestMethod().equals("GET")) {
            respond(http, 405, "Método não permitido", "text/plain");
            return;
        }

        Path folderFrontEnd = Path.of("src/main/resources/public").toAbsolutePath().normalize();
        if (!Files.isDirectory(folderFrontEnd)){
            throw new IllegalStateException("FrontEnd não encontrado!");
        }
        HttpHandler files = SimpleFileServer.createFileHandler(folderFrontEnd);
        servidor.createContext("/", exchange -> {
            if (exchange.getRequestURI().getPath().equals("/")){
                exchange.getRequestHeaders().set("Location", "index.html");
                exchange.sendResponseHeaders(302,-1);
                exchange.close();
                return;
            }
            files.handle(exchange);
            servidor.setExecutor(Executors.newFixedThreadPool(8));
        });
        /*try (InputStream file = Main.class.getResourceAsStream("/public/index.html")) {
            if (file == null) {
                respond(http, 404, "Página não encontrada", "text/plain");
                return;
            }


            byte[] page = file.readAllBytes();
            http.getResponseHeaders().set("Content-Type", "text/html; charset=UTF-8");
            http.sendResponseHeaders(200, page.length);
            http.getResponseBody().write(page);
            http.close();

        }*/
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

    private static void cadastrar(HttpExchange http) throws IOException, SQLException {
    }

    private static void respond(HttpExchange http, int status, String mensagem) throws IOException {
        respond(http, status, mensagem, "application/json");
    }

    private static void respond(HttpExchange http, int status, String mensagem, String tipo) throws IOException {
        byte[] response = mensagem.getBytes(StandardCharsets.UTF_8);
        http.getResponseHeaders().set("Content-type", tipo + "; charset=UTF-8");
        http.sendResponseHeaders(status, response.length);
        http.getResponseBody().write(response);
        http.close();
    }
}