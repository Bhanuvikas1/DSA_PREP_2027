# Three images from one source: the site, the runner that starts containers, and the locked container for users' code.

FROM maven:3-eclipse-temurin-21 AS jar
WORKDIR /build
COPY backend/pom.xml .
COPY backend/src src
RUN mvn -q -B -DskipTests package && cp target/dsa-prep.jar /dsa-prep.jar

FROM eclipse-temurin:21-jre AS unpacked
COPY --from=jar /dsa-prep.jar /build/dsa-prep.jar
RUN cd /build && java -Djarmode=tools -jar dsa-prep.jar extract --destination /app

FROM eclipse-temurin:21-jre AS site
COPY --from=unpacked /app /app
USER 10001:10001
CMD ["java", "-Xmx256m", "-XX:+UseSerialGC", "-jar", "/app/dsa-prep.jar"]

FROM eclipse-temurin:21-jre AS runner
COPY --from=docker:29-cli /usr/local/bin/docker /usr/local/bin/docker
COPY --from=unpacked /app /app
CMD ["java", "-Xmx128m", "-XX:+UseSerialGC", "-cp", "/app/dsa-prep.jar", "prep.dsa.execution.SandboxServer"]

FROM ubuntu:24.04 AS sandbox
RUN apt-get update \
    && apt-get install -y --no-install-recommends openjdk-21-jdk-headless gcc g++ python3 dotnet-sdk-8.0 \
    && rm -rf /var/lib/apt/lists/*
COPY --from=unpacked /app /app
ENV HOME=/tmp DOTNET_CLI_HOME=/tmp DOTNET_EnableDiagnostics=0
WORKDIR /tmp
USER 10001:10001
ENTRYPOINT ["java", "-Xmx160m", "-XX:+UseSerialGC", "-XX:TieredStopAtLevel=1", "-cp", "/app/dsa-prep.jar:/app/lib/*", "prep.dsa.execution.SandboxMain"]
