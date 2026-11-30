from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql://axion:axion@postgres:5432/axion"
    redis_url: str = "redis://redis:6379/0"
    agents_service_token: str = ""  # shared secret with the web app
    anthropic_api_key: str = ""
    google_generative_ai_api_key: str = ""
    openai_api_key: str = ""
    max_steps: int = 25
    run_timeout_seconds: int = 600


settings = Settings()
